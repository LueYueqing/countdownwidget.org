import { Suspense } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { confirmCheckoutSession, stripeConfigured, userHasLifetime } from "@/lib/billing"
import { startLifetimeCheckout } from "@/lib/billing-actions"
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
      <Suspense fallback={<Plans lifetime={false} note="" configured={false} />}>
        <PricingPlans searchParams={searchParams} />
      </Suspense>
    </div>
  )
}

async function PricingPlans({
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
              ? "Stripe is not configured on the server yet, so checkout cannot charge a card."
              : ""
  return <Plans lifetime={lifetime} note={note} configured={stripeConfigured()} loggedIn={Boolean(session)} />
}

function Plans({
  lifetime,
  note,
  configured,
  loggedIn = false,
}: {
  lifetime: boolean
  note: string
  configured: boolean
  loggedIn?: boolean
}) {
  return (
    <>
      {note ? <p className="mt-4 max-w-2xl text-sm text-foreground">{note}</p> : null}
      <div className="mt-8 grid gap-4 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Free</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <p className="text-3xl font-semibold">$0</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>Unlimited counters and views</li>
              <li>Script, iframe, and email link</li>
              <li>The countdownwidget.org link stays on the embed</li>
            </ul>
            <Button className="w-full rounded-full" render={<Link href="/" />}>
              Make a countdown
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lifetime</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <p className="text-3xl font-semibold">$19</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>One payment, not a subscription</li>
              <li>Removes the countdownwidget.org link on this account</li>
              <li>A Stripe refund removes Lifetime</li>
            </ul>
            {lifetime ? (
              <Button className="w-full rounded-full" variant="secondary" render={<Link href="/billing-update" />}>
                You have Lifetime
              </Button>
            ) : configured ? (
              <form action={startLifetimeCheckout} className="w-full">
                <Button type="submit" className="w-full rounded-full">
                  {loggedIn ? "Buy Lifetime" : "Log in to buy Lifetime"}
                </Button>
              </form>
            ) : (
              <Button type="button" className="w-full rounded-full" disabled>
                Checkout is not configured
              </Button>
            )}
            {configured ? null : (
              <p className="text-xs text-muted-foreground">The card form is not available until Stripe is connected.</p>
            )}
          </CardContent>
        </Card>
      </div>
    </>
  )
}
