export function browserTimeZone(): string {
  const zone = Intl.DateTimeFormat().resolvedOptions().timeZone
  return zone || "UTC"
}

export function listTimeZones(): string[] {
  try {
    return Intl.supportedValuesOf("timeZone")
  } catch {
    return [
      "UTC",
      "America/New_York",
      "America/Chicago",
      "America/Denver",
      "America/Los_Angeles",
      "Europe/London",
      "Europe/Paris",
      "Asia/Shanghai",
      "Asia/Tokyo",
      "Australia/Sydney",
    ]
  }
}

export function safeZone(zone: string): string {
  try {
    Intl.DateTimeFormat(undefined, { timeZone: zone })
    return zone
  } catch {
    return "UTC"
  }
}

export function timeZoneOffset(utcMs: number, timeZone: string): number {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone,
    hourCycle: "h23",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  })
  const map: Record<string, string> = {}
  for (const part of dtf.formatToParts(new Date(utcMs))) {
    if (part.type !== "literal") map[part.type] = part.value
  }
  const hour = Number(map.hour) === 24 ? 0 : Number(map.hour)
  const asUtc = Date.UTC(
    Number(map.year),
    Number(map.month) - 1,
    Number(map.day),
    hour,
    Number(map.minute),
    Number(map.second)
  )
  return asUtc - utcMs
}

export function zonedToUtc(date: string, time: string, timeZone: string): number {
  const zone = safeZone(timeZone)
  const [year, month, day] = date.split("-").map(Number)
  const [hour, minute] = time.split(":").map(Number)
  if (!year || !month || !day) return Date.now()
  const wall = Date.UTC(year, month - 1, day, hour || 0, minute || 0, 0)
  const first = wall - timeZoneOffset(wall, zone)
  return wall - timeZoneOffset(first, zone)
}

export type RepeatEvery = "day" | "week" | "month" | "year"

export function addWall(date: string, every: RepeatEvery, steps: number): string {
  const [year, month, day] = date.split("-").map(Number)
  const base = new Date(Date.UTC(year, month - 1, day))
  if (every === "day") base.setUTCDate(base.getUTCDate() + steps)
  if (every === "week") base.setUTCDate(base.getUTCDate() + steps * 7)
  if (every === "month") base.setUTCMonth(base.getUTCMonth() + steps)
  if (every === "year") base.setUTCFullYear(base.getUTCFullYear() + steps)
  return base.toISOString().slice(0, 10)
}

export function nextOccurrence(
  date: string,
  time: string,
  timeZone: string,
  every: RepeatEvery,
  now: number
): number {
  const first = zonedToUtc(date, time, timeZone)
  if (now <= first) return first
  const at = (steps: number) => zonedToUtc(addWall(date, every, steps), time, timeZone)
  let hi = 1
  while (at(hi) <= now && hi < 20000) hi *= 2
  let lo = 0
  while (lo < hi) {
    const mid = Math.floor((lo + hi) / 2)
    if (at(mid) <= now) lo = mid + 1
    else hi = mid
  }
  return at(lo)
}

export function nextJanuaryFirst(now: Date): string {
  const atMidnight =
    now.getMonth() === 0 &&
    now.getDate() === 1 &&
    now.getHours() === 0 &&
    now.getMinutes() === 0
  const year = atMidnight ? now.getFullYear() : now.getFullYear() + 1
  return `${year}-01-01`
}

export function localDate(now: Date): string {
  const month = String(now.getMonth() + 1).padStart(2, "0")
  const day = String(now.getDate()).padStart(2, "0")
  return `${now.getFullYear()}-${month}-${day}`
}

export function localTime(now: Date): string {
  return `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`
}

const DURATION_UNITS: Record<string, number> = {
  s: 1,
  sec: 1,
  secs: 1,
  second: 1,
  seconds: 1,
  m: 60,
  min: 60,
  mins: 60,
  minute: 60,
  minutes: 60,
  h: 3600,
  hr: 3600,
  hrs: 3600,
  hour: 3600,
  hours: 3600,
}

export function parseDuration(slug: string): number | null {
  const match = /^(\d{1,5})([a-z]+)$/i.exec(slug)
  if (!match) return null
  const count = Number(match[1])
  const unit = DURATION_UNITS[match[2].toLowerCase()]
  if (!unit || count <= 0) return null
  const seconds = count * unit
  if (seconds > 86400 * 30) return null
  return seconds
}

export function durationSlug(totalSeconds: number): string {
  if (totalSeconds > 0 && totalSeconds % 3600 === 0) return `${totalSeconds / 3600}hours`
  if (totalSeconds > 0 && totalSeconds % 60 === 0) return `${totalSeconds / 60}minutes`
  return `${totalSeconds}seconds`
}

export function formatWhen(ms: number, timeZone: string): string {
  return new Intl.DateTimeFormat("en-US", {
    timeZone: safeZone(timeZone),
    dateStyle: "long",
    timeStyle: "short",
  }).format(new Date(ms))
}

export function formatClock(ms: number, timeZone: string, hour12: boolean): { time: string; date: string } {
  const zone = safeZone(timeZone)
  const date = new Date(ms)
  return {
    time: new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      hour: "numeric",
      minute: "2-digit",
      second: "2-digit",
      hour12,
    }).format(date),
    date: new Intl.DateTimeFormat("en-US", {
      timeZone: zone,
      weekday: "short",
      month: "short",
      day: "numeric",
      year: "numeric",
    }).format(date),
  }
}
