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
    console.error("checkout failed", failureCode(error))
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
    console.error("billing portal failed", failureCode(error))
    return { error: "failed" }
  }
}

function failureCode(error: unknown) {
  if (!error || typeof error !== "object") return "unknown"
  const detail = "detail" in error ? error.detail : undefined
  if (detail && typeof detail === "object" && "code" in detail && typeof detail.code === "string") return detail.code
  return error instanceof Error ? error.message : "unknown"
}
