"use server"

import { redirect } from "next/navigation"
import { deleteTimer, insertTimer, type MadeTimer } from "@/lib/counters"
import { currentSession } from "@/lib/session"
import type { WidgetConfig } from "@/lib/widget"

export async function makeCounter(config: WidgetConfig): Promise<{ made?: MadeTimer; error?: string }> {
  const session = await currentSession()
  try {
    const made = await insertTimer(session?.id ?? null, config)
    return { made }
  } catch {
    return { error: "Could not save this timer. Try again." }
  }
}

export async function removeCounter(formData: FormData) {
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/my")
  await deleteTimer(session.id, String(formData.get("id") || ""))
  redirect("/my")
}
