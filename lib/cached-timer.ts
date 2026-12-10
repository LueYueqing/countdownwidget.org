import { cacheLife, cacheTag } from "next/cache"
import { findPublishedTimer, type StoredTimer } from "@/lib/counters"

export type CachedTimer = StoredTimer & { lifetime: boolean }

export function timerCacheTag(id: string) {
  return `timer-${id}`
}

export function ownerCacheTag(userId: string) {
  return `owner-${userId}`
}

export async function cachedTimer(id: string): Promise<CachedTimer | null> {
  "use cache"
  cacheLife("max")
  cacheTag(timerCacheTag(id))
  const timer = await findPublishedTimer(id)
  if (!timer) return null
  cacheTag(timerCacheTag(timer.slug))
  if (timer.legacyId) cacheTag(timerCacheTag(timer.legacyId))
  if (timer.userId) cacheTag(ownerCacheTag(timer.userId))
  return {
    slug: timer.slug,
    kind: timer.kind,
    name: timer.name,
    config: timer.config,
    lifetime: timer.lifetime,
  }
}
