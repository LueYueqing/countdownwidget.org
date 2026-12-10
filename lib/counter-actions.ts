"use server"

import { updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { timerCacheTag } from "@/lib/cached-timer"
import { cloneTimer, deleteTimer, insertTimer, updateTimer, type MadeTimer } from "@/lib/counters"
import { currentSession } from "@/lib/session"
import type { WidgetConfig } from "@/lib/widget"

export async function makeCounter(config: WidgetConfig, publicId?: string): Promise<{ made?: MadeTimer; error?: string }> {
  const session = await currentSession()
  let made: MadeTimer | undefined
  try {
    made = publicId ? (await updateTimer(publicId, config)) ?? undefined : await insertTimer(session?.id ?? null, config)
  } catch {
    return { error: "Could not save this timer. Try again." }
  }
  if (!made) return { error: "Could not save this timer. Try again." }
  if (publicId) updateTag(timerCacheTag(publicId))
  return { made }
}

export async function removeCounter(formData: FormData) {
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/my")
  const id = String(formData.get("id") || "")
  await deleteTimer(session.id, id)
  updateTag(timerCacheTag(id))
  redirect("/my")
}

export async function cloneCounter(formData: FormData) {
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/my")
  await cloneTimer(session.id, String(formData.get("id") || ""))
  redirect("/my")
}
