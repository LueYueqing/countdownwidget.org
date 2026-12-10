import { Suspense } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { openBillingPortal } from "@/lib/billing-actions"
import { stripeConfigured, userHasLifetime } from "@/lib/billing"
import { currentSession } from "@/lib/session"

export const metadata = { title: "Billing" }

export default function Page({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  return (
    <article className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Update billing details</h1>
      <Suspense fallback={<p className="mt-4 text-sm text-muted-foreground">Loading billing details.</p>}>
        <Billing searchParams={searchParams} />
      </Suspense>
    </article>
  )
}

async function Billing({ searchParams }: { searchParams: Promise<{ billing?: string }> }) {
  const params = await searchParams
  const session = await currentSession()
  const lifetime = session ? await userHasLifetime(session.id) : false
  const note =
    params.billing === "unconfigured"
      ? "Stripe is not configured on the server yet."
      : params.billing === "none"
        ? "This account has no Stripe customer yet. Buy Lifetime first."
        : params.billing === "error"
          ? "The Stripe billing portal could not be opened. In the Stripe dashboard, turn on the customer portal, then try again."
          : ""
  return (
    <>
      <p className="mt-4 text-sm leading-6 text-muted-foreground">
        Lifetime is a one-time $19 payment through Stripe. It is not a subscription. The portal shows the receipt and, when Stripe allows it, the card used for that payment.
      </p>
      {note ? <p className="mt-4 text-sm text-foreground">{note}</p> : null}
      {lifetime ? <p className="mt-4 text-sm text-foreground">This account has Lifetime.</p> : null}
      <div className="mt-6 flex flex-wrap gap-3">
        {session && stripeConfigured() ? (
          <form action={openBillingPortal}>
            <Button type="submit" className="rounded-full">
              Open billing portal
            </Button>
          </form>
        ) : (
          <Button className="rounded-full" render={<Link href={session ? "/pricing" : "/accounts/login?next=/billing-update"} />}>
            {session ? "View pricing" : "Log in"}
          </Button>
        )}
        <Button variant="outline" className="rounded-full" render={<Link href="/pricing" />}>
          Back to pricing
        </Button>
      </div>
    </>
  )
}
