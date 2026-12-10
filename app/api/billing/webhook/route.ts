import Stripe from "stripe"
import { NextResponse } from "next/server"
import { grantLifetimeFromCheckout, revokeLifetimeForPaymentIntent, stripeClient } from "@/lib/billing"

export async function POST(request: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET?.trim()
  if (!secret || !process.env.STRIPE_SECRET_KEY) {
    return NextResponse.json({ error: "Stripe webhook is not configured" }, { status: 500 })
  }
  const signature = request.headers.get("stripe-signature")
  if (!signature) return NextResponse.json({ error: "Missing signature" }, { status: 400 })
  const payload = await request.text()
  let event: Stripe.Event
  try {
    event = stripeClient().webhooks.constructEvent(payload, signature, secret)
  } catch {
    return NextResponse.json({ error: "Invalid signature" }, { status: 400 })
  }
  if (event.type === "checkout.session.completed") {
    await grantLifetimeFromCheckout(event.data.object)
  }
  if (event.type === "charge.refunded") {
    const charge = event.data.object
    if (charge.amount_refunded >= charge.amount) {
      const intent = typeof charge.payment_intent === "string" ? charge.payment_intent : charge.payment_intent?.id
      await revokeLifetimeForPaymentIntent(intent ?? null)
    }
  }
  return NextResponse.json({ received: true })
}
