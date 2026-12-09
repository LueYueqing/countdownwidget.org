import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

export const metadata = {
  title: "Pricing",
  description: "Free countdown timers for your website. Lifetime logo removal is $49 once billing is connected.",
}

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl">
      <h1 className="text-2xl font-semibold tracking-tight">Pricing</h1>
      <p className="mt-2 max-w-2xl text-sm leading-6 text-muted-foreground">
        Make and embed as many timers as you want. The free plan keeps a small countdownwidget.org link on the embed. Lifetime is a one-time $49 to remove that link, with a 60-day refund once billing is connected.
      </p>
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
            <Button className="rounded-full" render={<Link href="/" />}>
              Make a countdown
            </Button>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Lifetime</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-3">
            <p className="text-3xl font-semibold">$49</p>
            <ul className="space-y-1 text-sm text-muted-foreground">
              <li>One payment, not a subscription</li>
              <li>Removes the countdownwidget.org link</li>
              <li>60-day refund once checkout exists</li>
            </ul>
            <Button type="button" className="rounded-full" disabled>
              Billing is not connected
            </Button>
            <p className="text-xs text-muted-foreground">
              This button does not charge a card. Until billing is connected, every embed keeps the link.
            </p>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
