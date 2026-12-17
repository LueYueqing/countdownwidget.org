"use server"

import { updateTag } from "next/cache"
import { redirect } from "next/navigation"
import { timerCacheTag } from "@/lib/cached-timer"
import { cloneTimer, deleteTimer, insertTimer, updateTimer, type MadeTimer, type WrittenTimer } from "@/lib/counters"
import { currentSession } from "@/lib/session"
import type { WidgetConfig } from "@/lib/widget"

function withoutLegacy(saved: WrittenTimer): MadeTimer {
  const { legacyId: _legacyId, ...made } = saved
  return made
}

function touchTimer(id: string, saved: { slug: string; legacyId: string | null }) {
  updateTag(timerCacheTag(saved.slug))
  if (saved.legacyId) updateTag(timerCacheTag(saved.legacyId))
  if (id !== saved.slug) updateTag(timerCacheTag(id))
}

export async function makeCounter(config: WidgetConfig, slug?: string): Promise<{ made?: MadeTimer; error?: string }> {
  const session = await currentSession()
  let made: MadeTimer | undefined
  try {
    if (slug) {
      if (!session) return { error: "Log in to edit this timer." }
      const saved = await updateTimer(slug, session.id, config)
      if (saved) {
        touchTimer(slug, saved)
        made = withoutLegacy(saved)
      }
    } else {
      made = await insertTimer(session?.id ?? null, config)
    }
  } catch {
    return { error: "Could not save this timer. Try again." }
  }
  if (!made) return { error: slug ? "You can only edit a timer on your account." : "Could not save this timer. Try again." }
  return { made }
}

export async function removeCounter(formData: FormData) {
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/dashboard/timers")
  const id = String(formData.get("id") || "")
  const removed = await deleteTimer(session.id, id)
  if (removed) touchTimer(id, removed)
  redirect("/dashboard/timers")
}

export async function cloneCounter(formData: FormData) {
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/dashboard/timers")
  await cloneTimer(session.id, String(formData.get("id") || ""))
  redirect("/dashboard/timers")
}
