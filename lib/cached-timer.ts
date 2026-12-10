import { cacheLife, cacheTag } from "next/cache"
import { findTimer, type StoredTimer } from "@/lib/counters"

export function timerCacheTag(id: string) {
  return `timer-${id}`
}

export async function cachedTimer(id: string): Promise<StoredTimer | null> {
  "use cache"
  cacheLife("hours")
  cacheTag(timerCacheTag(id))
  return findTimer(id)
}
