import { Suspense } from "react"
import { PricingPlans } from "@/components/pricing-plans"
import { confirmCheckoutSession, stripeConfigured, userHasLifetime } from "@/lib/billing"
import { currentSession } from "@/lib/session"

export const metadata = {
  title: "Pricing",
  description: "Free countdown timers for your website. Lifetime is a one-time $19 payment that removes the countdownwidget.org link.",
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string; session_id?: string }>
}) {
  return (
    <div className="w-full px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Pricing</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        Make and embed as many timers as you want. The free plan keeps a small countdownwidget.org link on the embed. Lifetime is a one-time $19 payment. It removes that link from timers saved on the account.
      </p>
      <Suspense fallback={<PricingPlans lifetime={false} note="" configured={false} />}>
        <PricingBody searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

async function PricingBody({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string; session_id?: string }>
}) {
  const params = await searchParams
  if (params.checkout === "success" && params.session_id) await confirmCheckoutSession(params.session_id)
  const session = await currentSession()
  const lifetime = session ? await userHasLifetime(session.id) : false
  const note =
    params.checkout === "success" && lifetime
      ? "Lifetime is active. Embeds for timers on this account no longer show the countdownwidget.org link."
      : params.checkout === "success"
        ? "Stripe has not confirmed the payment yet. Refresh this page in a moment."
        : params.checkout === "cancel"
          ? "Checkout was canceled. You have not been charged."
          : params.checkout === "error"
            ? "Checkout could not start. Try again."
            : params.checkout === "unconfigured"
              ? "Card checkout is temporarily unavailable while Stripe is being connected. Free embeds work now; email hello@countdownwidget.org for help with a Lifetime order."
              : ""
  return (
    <PricingPlans
      lifetime={lifetime}
      note={note}
      configured={stripeConfigured()}
      loggedIn={Boolean(session)}
      billingHref="/dashboard/billing"
    />
  )
}
