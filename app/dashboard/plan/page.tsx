import { Suspense } from "react"
import { PricingPlans } from "@/components/pricing-plans"
import { confirmCheckoutSession, stripeConfigured, userHasLifetime } from "@/lib/billing"
import { requireUser } from "@/lib/dashboard"

export const metadata = { title: "Plan" }

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string; session_id?: string }>
}) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading plan.</p>}>
      <Plan searchParams={searchParams} />
    </Suspense>
  )
}

async function Plan({
  searchParams,
}: {
  searchParams: Promise<{ checkout?: string; session_id?: string }>
}) {
  const session = await requireUser("/dashboard/plan")
  const params = await searchParams
  if (params.checkout === "success" && params.session_id) await confirmCheckoutSession(params.session_id)
  const lifetime = await userHasLifetime(session.id)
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
    <div className="grid gap-2">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Plan</h1>
        <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
          Free keeps the site link on embeds. Lifetime is a one-time $19 payment that removes it for timers on this account.
        </p>
      </div>
      <PricingPlans
        lifetime={lifetime}
        note={note}
        configured={stripeConfigured()}
        loggedIn
        showGuide={false}
        billingHref="/dashboard/billing"
      />
    </div>
  )
}
