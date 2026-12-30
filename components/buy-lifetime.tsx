"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { startLifetimeCheckout } from "@/lib/billing-actions"

export function BuyLifetimeButton({ loggedIn }: { loggedIn: boolean }) {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  async function buy() {
    setPending(true)
    setError("")
    const result = await startLifetimeCheckout()
    if (result.url) {
      window.location.assign(result.url)
      return
    }
    setPending(false)
    if (result.error === "login") {
      window.location.assign("/accounts/login?next=/dashboard/plan")
      return
    }
    if (result.error === "lifetime") {
      window.location.assign("/dashboard/plan")
      return
    }
    if (result.error === "unconfigured") {
      setError("Card checkout is temporarily unavailable while Stripe is being connected. Email hello@countdownwidget.org for help with a Lifetime order.")
      return
    }
    setError("Checkout could not start. Try again.")
  }

  return (
    <div className="grid gap-2">
      <Button type="button" className="w-full rounded-full" disabled={pending} onClick={() => void buy()}>
        {pending ? "Opening checkout…" : loggedIn ? "Buy Lifetime" : "Log in to buy Lifetime"}
      </Button>
      {error ? <p className="text-xs text-foreground">{error}</p> : null}
    </div>
  )
}
