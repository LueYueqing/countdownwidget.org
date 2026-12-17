import { Suspense } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { OpenBillingPortalButton } from "@/components/open-billing-portal"
import { stripeConfigured, userHasLifetime } from "@/lib/billing"
import { requireUser } from "@/lib/dashboard"

export const metadata = { title: "Billing" }

export default function Page({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading billing.</p>}>
      <Billing searchParams={searchParams} />
    </Suspense>
  )
}

async function Billing({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  const session = await requireUser("/dashboard/billing")
  const params = await searchParams
  const lifetime = await userHasLifetime(session.id)
  const note =
    params.billing === "unconfigured"
      ? "Stripe is not configured on the server yet."
      : params.billing === "none"
        ? "This account has no Stripe customer yet. Buy Lifetime first."
        : params.billing === "error"
          ? "The Stripe billing portal could not be opened. In the Stripe dashboard, turn on the customer portal, then try again."
          : ""
  return (
    <div className="grid max-w-2xl gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Billing</h1>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Lifetime is a one-time $19 payment through Stripe. It is not a subscription. The portal shows the receipt and, when Stripe allows it, the card used for that payment.
        </p>
      </div>
      {note ? <p className="text-sm text-foreground">{note}</p> : null}
      {lifetime ? <p className="text-sm text-foreground">This account has Lifetime.</p> : null}
      <div className="flex flex-wrap gap-3">
        {stripeConfigured() ? (
          <OpenBillingPortalButton />
        ) : (
          <Button className="rounded-full" render={<Link href="/dashboard/plan" />}>
            View plan
          </Button>
        )}
        <Button variant="outline" className="rounded-full" render={<Link href="/dashboard/plan" />}>
          Back to plan
        </Button>
      </div>
    </div>
  )
}
