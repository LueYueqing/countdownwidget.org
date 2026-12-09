export type Session = {
  email: string
  name: string
}

export type SavedCounter = {
  id: string
  name: string
  kind: string
  href: string
  updated: number
}

const SESSION_KEY = "cw-session"
const COUNTERS_KEY = "cw-counters"

function dispatch() {
  window.dispatchEvent(new Event("cw-session"))
}

export function readSession(): Session | null {
  if (typeof window === "undefined") return null
  try {
    const raw = localStorage.getItem(SESSION_KEY)
    if (!raw) return null
    const parsed = JSON.parse(raw) as Partial<Session>
    if (!parsed.email || !parsed.email.includes("@")) return null
    return { email: parsed.email, name: parsed.name || parsed.email }
  } catch {
    return null
  }
}

export function writeSession(session: Session) {
  localStorage.setItem(SESSION_KEY, JSON.stringify(session))
  dispatch()
}

export function clearSession() {
  localStorage.removeItem(SESSION_KEY)
  dispatch()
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
