"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { openBillingPortal } from "@/lib/billing-actions"

export function OpenBillingPortalButton() {
  const [pending, setPending] = useState(false)
  const [error, setError] = useState("")

  async function open() {
    setPending(true)
    setError("")
    const result = await openBillingPortal()
    if (result.url) {
      window.location.assign(result.url)
      return
    }
    setPending(false)
    if (result.error === "login") {
      window.location.assign("/accounts/login?next=/dashboard/billing")
      return
    }
    if (result.error === "unconfigured") {
      setError("Stripe is not configured on the server yet.")
      return
    }
    if (result.error === "none") {
      setError("This account has no Stripe customer yet. Buy Lifetime first.")
      return
    }
    setError("The Stripe billing portal could not be opened. In the Stripe dashboard, turn on the customer portal, then try again.")
  }

  return (
    <div className="grid gap-2">
      <Button type="button" className="rounded-full" disabled={pending} onClick={() => void open()}>
        {pending ? "Opening portal…" : "Open billing portal"}
      </Button>
      {error ? <p className="text-sm text-foreground">{error}</p> : null}
    </div>
  )
}
