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
              <li>Save and copy the script, iframe, and email link without an account</li>
              <li>The countdownwidget.org link stays on the embed</li>
              <li>No view cap and no site allowlist</li>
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
              <li>One payment of $19, not a subscription</li>
              <li>Removes the countdownwidget.org link on timers saved to this account</li>
              <li>Lets this account upload a background image</li>
              <li>A Stripe refund removes Lifetime and brings the link back. Timers stay.</li>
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
      <section className="mt-10 max-w-3xl space-y-3 text-sm leading-6 text-muted-foreground">
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Is the countdown widget free?</h2>
        <p>Making a timer, previewing it, and copying the script, iframe, or email link are free. The email is the fixed time plus a link. It does not run the live seconds. The free embed shows a small countdownwidget.org link.</p>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Do I need an account?</h2>
        <p>No account is required to create a timer or copy its embed. An account is required to edit that timer later, to see it under My counters, to buy Lifetime, and to upload your own background image. A visitor can open a public timer with no account. A timer saved while logged out is stored, but you cannot edit it afterward. Copy the code before you close the page.</p>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Free vs Lifetime</h2>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="border-b text-foreground">
                <th className="py-2 pr-4 font-medium"> </th>
                <th className="py-2 pr-4 font-medium">Free</th>
                <th className="py-2 font-medium">Lifetime</th>
              </tr>
            </thead>
            <tbody>
              <tr className="border-b">
                <th className="py-2 pr-4 font-medium text-foreground">Create and copy the embed</th>
                <td className="py-2 pr-4">Yes, no account</td>
                <td className="py-2">Yes</td>
              </tr>
              <tr className="border-b">
                <th className="py-2 pr-4 font-medium text-foreground">Edit later and My counters</th>
                <td className="py-2 pr-4">Free account</td>
                <td className="py-2">Included</td>
              </tr>
              <tr className="border-b">
                <th className="py-2 pr-4 font-medium text-foreground">countdownwidget.org link</th>
                <td className="py-2 pr-4">Shown</td>
                <td className="py-2">Removed on this account</td>
              </tr>
              <tr>
                <th className="py-2 pr-4 font-medium text-foreground">Your own background image</th>
                <td className="py-2 pr-4">No</td>
                <td className="py-2">Yes, after you log in</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h2 className="text-lg font-semibold tracking-tight text-foreground">Limits</h2>
        <p>There is no view cap and no list of allowed websites. My counters shows the 100 most recently updated timers on the account. A background image must be a JPEG, PNG, or WebP under 4 MB. There is no subscription to cancel. A Stripe refund removes Lifetime. The timers remain, and the site link returns on embeds for that account.</p>
        <p>There is no monthly or yearly Pro plan. Repeat countdowns, buttons, the layouts, looks saved in this browser, and the view and click totals stay available without Lifetime. Lifetime does not unlock those. It removes the site link and allows your own background image. Email does not include an animated countdown, and there is no server API.</p>
      </section>
    </>
  )
}
