"use server"

import { redirect } from "next/navigation"
import { billingPortalUrl, startCheckout, stripeConfigured, userHasLifetime } from "@/lib/billing"
import { currentSession } from "@/lib/session"

export async function startLifetimeCheckout() {
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/pricing")
  if (await userHasLifetime(session.id)) redirect("/pricing")
  if (!stripeConfigured()) redirect("/pricing?checkout=unconfigured")
  let url: string | null = null
  try {
    url = await startCheckout(session.id, session.email)
  } catch {
    redirect("/pricing?checkout=error")
  }
  if (!url) redirect("/pricing?checkout=error")
  redirect(url)
}

export async function openBillingPortal() {
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/billing-update")
  if (!stripeConfigured()) redirect("/billing-update?billing=unconfigured")
  let url: string | null = null
  try {
    url = await billingPortalUrl(session.id)
  } catch {
    redirect("/billing-update?billing=error")
  }
  if (!url) redirect("/billing-update?billing=none")
  redirect(url)
}
