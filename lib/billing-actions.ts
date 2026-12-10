"use server"

import { billingPortalUrl, startCheckout, stripeConfigured, userHasLifetime } from "@/lib/billing"
import { currentSession } from "@/lib/session"

export type BillingActionResult = { url?: string; error?: "login" | "lifetime" | "unconfigured" | "none" | "failed" }

export async function startLifetimeCheckout(): Promise<BillingActionResult> {
  const session = await currentSession()
  if (!session) return { error: "login" }
  if (await userHasLifetime(session.id)) return { error: "lifetime" }
  if (!stripeConfigured()) return { error: "unconfigured" }
  try {
    const url = await startCheckout(session.id, session.email)
    if (!url) return { error: "failed" }
    return { url }
  } catch (error) {
    console.error("checkout failed", error instanceof Error ? error.message : "unknown")
    return { error: "failed" }
  }
}

export async function openBillingPortal(): Promise<BillingActionResult> {
  const session = await currentSession()
  if (!session) return { error: "login" }
  if (!stripeConfigured()) return { error: "unconfigured" }
  try {
    const url = await billingPortalUrl(session.id)
    if (!url) return { error: "none" }
    return { url }
  } catch (error) {
    console.error("billing portal failed", error instanceof Error ? error.message : "unknown")
    return { error: "failed" }
  }
}
