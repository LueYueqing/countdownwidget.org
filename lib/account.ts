export type SavedCounter = {
  id: string
  name: string
  kind: string
  href: string
  updated: number
}

const COUNTERS_KEY = "cw-counters"

function dispatch() {
  window.dispatchEvent(new Event("cw-session"))
}

export function readCounters(): SavedCounter[] {
  if (typeof window === "undefined") return []
  try {
    const raw = localStorage.getItem(COUNTERS_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw) as SavedCounter[]
    if (!Array.isArray(parsed)) return []
    return parsed.filter((item) => item && item.href && item.name)
  } catch {
    return []
  }
}

export function saveCounter(counter: SavedCounter) {
  const current = readCounters().filter((item) => item.href !== counter.href)
  current.unshift(counter)
  localStorage.setItem(COUNTERS_KEY, JSON.stringify(current.slice(0, 100)))
  dispatch()
}

export function deleteCounter(id: string) {
  const next = readCounters().filter((item) => item.id !== id)
  localStorage.setItem(COUNTERS_KEY, JSON.stringify(next))
  dispatch()
}
