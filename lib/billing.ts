import https from "https"
import { revalidateTag } from "next/cache"
import { after } from "next/server"
import Stripe from "stripe"
import { ownerCacheTag } from "@/lib/cached-timer"
import { query } from "@/lib/db"

export const LIFETIME_CENTS = 1900
export const LIFETIME_CURRENCY = "usd"
const ORIGIN = "https://countdownwidget.org"

export function stripeConfigured() {
  return Boolean(process.env.STRIPE_SECRET_KEY)
}

export function stripeClient() {
  const key = process.env.STRIPE_SECRET_KEY
  if (!key) throw new Error("STRIPE_SECRET_KEY is not set")
  // Vercel freezes the function between requests. Stripe's default agent
  // keeps the socket open, then the next click writes to a socket Stripe
  // already closed. A fresh connection avoids that.
  return new Stripe(key, {
    httpAgent: new https.Agent({ keepAlive: false, family: 4 }),
  })
}

export async function userHasLifetime(userId: string) {
  const rows = await query<{ lifetime_at: Date | null }>(
    "select lifetime_at from public.users where id = $1",
    [userId],
  )
  return Boolean(rows[0]?.lifetime_at)
}

async function ensureCustomer(userId: string, email: string) {
  const stripe = stripeClient()
  const rows = await query<{ stripe_customer_id: string | null }>(
    "select stripe_customer_id from public.users where id = $1",
    [userId],
  )
  const existing = rows[0]?.stripe_customer_id
  if (existing) return existing
  const customer = await stripe.customers.create({ email, metadata: { userId } })
  await query(
    `update public.users
     set stripe_customer_id = $2, updated_at = now()
     where id = $1 and stripe_customer_id is null`,
    [userId, customer.id],
  )
  const saved = await query<{ stripe_customer_id: string | null }>(
    "select stripe_customer_id from public.users where id = $1",
    [userId],
  )
  return saved[0]?.stripe_customer_id || customer.id
}

export async function startCheckout(userId: string, email: string) {
  const stripe = stripeClient()
  const customer = await ensureCustomer(userId, email)
  const checkout = await stripe.checkout.sessions.create({
    mode: "payment",
    customer,
    client_reference_id: userId,
    metadata: { userId },
    line_items: [
      {
        quantity: 1,
        price_data: {
          currency: LIFETIME_CURRENCY,
          unit_amount: LIFETIME_CENTS,
          product_data: {
            name: "Countdown Widget Lifetime",
            description: "One payment. Removes the countdownwidget.org link from timers on this account.",
          },
        },
      },
    ],
    success_url: `${ORIGIN}/pricing?checkout=success&session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${ORIGIN}/pricing?checkout=cancel`,
  })
  await query(
    `insert into public.orders (user_id, stripe_checkout_session_id, amount_cents, currency, status)
     values ($1, $2, $3, $4, 'pending')
     on conflict (stripe_checkout_session_id) where stripe_checkout_session_id is not null do nothing`,
    [userId, checkout.id, LIFETIME_CENTS, LIFETIME_CURRENCY],
  )
  return checkout.url
}

function paymentIntentId(value: string | Stripe.PaymentIntent | null | undefined) {
  if (!value) return null
  return typeof value === "string" ? value : value.id
}

export async function grantLifetimeFromCheckout(session: Stripe.Checkout.Session) {
  if (session.mode !== "payment" || session.payment_status !== "paid") return
  const userId = session.metadata?.userId || session.client_reference_id
  if (!userId || !/^[0-9a-f-]{36}$/i.test(userId)) return
  const intent = paymentIntentId(session.payment_intent)
  await query(
    `insert into public.orders (user_id, stripe_checkout_session_id, stripe_payment_intent_id, amount_cents, currency, status, paid_at)
     values ($1, $2, $3, $4, $5, 'paid', now())
     on conflict (stripe_checkout_session_id) where stripe_checkout_session_id is not null do update
       set status = 'paid',
           paid_at = coalesce(public.orders.paid_at, now()),
           stripe_payment_intent_id = coalesce(excluded.stripe_payment_intent_id, public.orders.stripe_payment_intent_id),
           amount_cents = excluded.amount_cents,
           currency = excluded.currency`,
    [userId, session.id, intent, session.amount_total ?? LIFETIME_CENTS, session.currency ?? LIFETIME_CURRENCY],
  )
  await query(
    `update public.users
     set plan = 'lifetime', lifetime_at = coalesce(lifetime_at, now()), updated_at = now()
     where id = $1`,
    [userId],
  )
  refreshOwnerTimers(userId)
}

export async function confirmCheckoutSession(sessionId: string) {
  if (!stripeConfigured() || !sessionId.startsWith("cs_")) return
  const session = await stripeClient().checkout.sessions.retrieve(sessionId)
  await grantLifetimeFromCheckout(session)
}

export async function revokeLifetimeForPaymentIntent(paymentIntentId: string | null) {
  if (!paymentIntentId) return
  const rows = await query<{ user_id: string }>(
    `update public.orders
     set status = 'refunded', refunded_at = now()
     where stripe_payment_intent_id = $1 and status = 'paid'
     returning user_id`,
    [paymentIntentId],
  )
  const userId = rows[0]?.user_id
  if (!userId) return
  await query(
    `update public.users
     set plan = 'free', lifetime_at = null, updated_at = now()
     where id = $1
       and not exists (select 1 from public.orders where user_id = $1 and status = 'paid')`,
    [userId],
  )
  refreshOwnerTimers(userId)
}

function refreshOwnerTimers(userId: string) {
  after(() => {
    revalidateTag(ownerCacheTag(userId), "max")
  })
}

export async function billingPortalUrl(userId: string) {
  const rows = await query<{ stripe_customer_id: string | null }>(
    "select stripe_customer_id from public.users where id = $1",
    [userId],
  )
  const customer = rows[0]?.stripe_customer_id
  if (!customer) return null
  const portal = await stripeClient().billingPortal.sessions.create({
    customer,
    return_url: `${ORIGIN}/billing-update`,
  })
  return portal.url
}
