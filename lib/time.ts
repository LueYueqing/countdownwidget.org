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

export type WallTime = {
  year: number
  month: number
  day: number
  hour: number
  minute: number
  second: number
}

export function wallParts(utcMs: number, timeZone: string): WallTime {
  const dtf = new Intl.DateTimeFormat("en-US", {
    timeZone: safeZone(timeZone),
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
  return {
    year: Number(map.year),
    month: Number(map.month),
    day: Number(map.day),
    hour: Number(map.hour) === 24 ? 0 : Number(map.hour),
    minute: Number(map.minute),
    second: Number(map.second),
  }
}

export function timeZoneOffset(utcMs: number, timeZone: string): number {
  const wall = wallParts(utcMs, timeZone)
  const asUtc = Date.UTC(wall.year, wall.month - 1, wall.day, wall.hour, wall.minute, wall.second)
  return asUtc - utcMs
}

function daysInMonth(year: number, month: number): number {
  return new Date(Date.UTC(year, month, 0)).getUTCDate()
}

function addCalendar(wall: WallTime, years: number, months: number): WallTime {
  const monthIndex = wall.month - 1 + months
  const year = wall.year + years + Math.floor(monthIndex / 12)
  const month = ((monthIndex % 12) + 12) % 12
  return {
    year,
    month: month + 1,
    day: Math.min(wall.day, daysInMonth(year, month + 1)),
    hour: wall.hour,
    minute: wall.minute,
    second: wall.second,
  }
}

function wallAtOrBefore(left: WallTime, right: WallTime): boolean {
  const keys = ["year", "month", "day", "hour", "minute", "second"] as const
  for (const key of keys) {
    if (left[key] < right[key]) return true
    if (left[key] > right[key]) return false
  }
  return true
}

function julianDay(wall: Pick<WallTime, "year" | "month" | "day">): number {
  const shift = Math.floor((14 - wall.month) / 12)
  const year = wall.year + 4800 - shift
  const month = wall.month + 12 * shift - 3
  return (
    wall.day +
    Math.floor((153 * month + 2) / 5) +
    365 * year +
    Math.floor(year / 4) -
    Math.floor(year / 100) +
    Math.floor(year / 400) -
    32045
  )
}

export type CalendarParts = {
  years: number
  months: number
  days: number
  hours: number
  minutes: number
  seconds: number
}

export function calendarBetween(start: WallTime, end: WallTime): CalendarParts {
  const zero = { years: 0, months: 0, days: 0, hours: 0, minutes: 0, seconds: 0 }
  if (!wallAtOrBefore(start, end)) return zero
  let years = end.year - start.year
  if (!wallAtOrBefore(addCalendar(start, years, 0), end)) years -= 1
  if (years < 0) years = 0
  let months = 0
  while (months < 12 && wallAtOrBefore(addCalendar(start, years, months + 1), end)) months += 1
  const anchor = addCalendar(start, years, months)
  let days = julianDay(end) - julianDay(anchor)
  let hours = end.hour - anchor.hour
  let minutes = end.minute - anchor.minute
  let seconds = end.second - anchor.second
  if (seconds < 0) {
    seconds += 60
    minutes -= 1
  }
  if (minutes < 0) {
    minutes += 60
    hours -= 1
  }
  if (hours < 0) {
    hours += 24
    days -= 1
  }
  return { years, months, days, hours, minutes, seconds }
}

export function daysAcrossMonths(start: WallTime, years: number, months: number): number {
  if (months <= 0) return 0
  return julianDay(addCalendar(start, years, months)) - julianDay(addCalendar(start, years, 0))
}

export type MomentAdjustment = "none" | "gap" | "overlap"

export type FixedMoment = {
  utc: number
  label: string
  zone: string
  adjustment: MomentAdjustment
}

function askedWall(date: string, time: string): WallTime | null {
  const [year, month, day] = date.split("-").map(Number)
  const [hour, minute] = time.split(":").map(Number)
  if (!year || !month || !day) return null
  return { year, month, day, hour: hour || 0, minute: minute || 0, second: 0 }
}

function sameClock(left: WallTime, right: WallTime): boolean {
  return left.year === right.year && left.month === right.month && left.day === right.day && left.hour === right.hour && left.minute === right.minute
}

export function fixedMoment(date: string, time: string, timeZone: string): FixedMoment {
  const zone = safeZone(timeZone)
  const asked = askedWall(date, time)
  if (!asked) {
    const utc = Date.now()
    return { utc, label: formatWhen(utc, zone), zone, adjustment: "none" }
  }
  const wall = Date.UTC(asked.year, asked.month - 1, asked.day, asked.hour, asked.minute, 0)
  const first = wall - timeZoneOffset(wall, zone)
  let utc = wall - timeZoneOffset(first, zone)
  const back = wallParts(utc, zone)
  let adjustment: MomentAdjustment = "none"
  if (!sameClock(back, asked)) {
    adjustment = "gap"
    const delta =
      Date.UTC(asked.year, asked.month - 1, asked.day, asked.hour, asked.minute) -
      Date.UTC(back.year, back.month - 1, back.day, back.hour, back.minute)
    if (delta > 0 && delta <= 3 * 60 * 60 * 1000) utc += delta
  } else {
    for (const minutes of [120, 90, 60, 30]) {
      const prev = utc - minutes * 60 * 1000
      if (sameClock(wallParts(prev, zone), asked)) {
        utc = prev
        adjustment = "overlap"
        break
      }
    }
    if (adjustment === "none") {
      for (const minutes of [30, 60, 90, 120]) {
        const next = utc + minutes * 60 * 1000
        if (sameClock(wallParts(next, zone), asked)) {
          adjustment = "overlap"
          break
        }
      }
    }
  }
  return { utc, label: formatWhen(utc, zone), zone, adjustment }
}

export function zonedToUtc(date: string, time: string, timeZone: string): number {
  return fixedMoment(date, time, timeZone).utc
}

export type RepeatEvery = "day" | "week" | "month" | "year"

export function addWall(date: string, every: RepeatEvery, steps: number): string {
  const [year, month, day] = date.split("-").map(Number)
  if (every === "month" || every === "year") {
    const monthIndex = month - 1 + (every === "year" ? steps * 12 : steps)
    const nextYear = year + Math.floor(monthIndex / 12)
    const nextMonth = ((monthIndex % 12) + 12) % 12
    const nextDay = Math.min(day, daysInMonth(nextYear, nextMonth + 1))
    return new Date(Date.UTC(nextYear, nextMonth, nextDay)).toISOString().slice(0, 10)
  }
  const base = new Date(Date.UTC(year, month - 1, day))
  if (every === "week") base.setUTCDate(base.getUTCDate() + steps * 7)
  else base.setUTCDate(base.getUTCDate() + steps)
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

export function nextCycle(
  date: string,
  time: string,
  timeZone: string,
  every: RepeatEvery,
  days: number[],
  now: number
): number {
  const selected = [...new Set(days.filter((day) => day >= 0 && day <= 6))]
  if (every !== "week" || selected.length === 0) return nextOccurrence(date, time, timeZone, every, now)
  const origin = zonedToUtc(date, time, timeZone)
  const start = now < origin ? date : wallParts(now, safeZone(timeZone))
  const startDate = typeof start === "string" ? start : isoDate(start)
  for (let step = 0; step < 14; step += 1) {
    const day = addWall(startDate, "day", step)
    const weekday = new Date(`${day}T00:00:00Z`).getUTCDay()
    if (!selected.includes(weekday)) continue
    const at = zonedToUtc(day, time, timeZone)
    if (at >= origin && at > now) return at
  }
  return nextOccurrence(date, time, timeZone, "week", now)
}

function isoDate(wall: WallTime): string {
  return `${wall.year}-${String(wall.month).padStart(2, "0")}-${String(wall.day).padStart(2, "0")}`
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

export function durationPhrase(totalSeconds: number): string {
  if (totalSeconds > 0 && totalSeconds % 3600 === 0) return `${totalSeconds / 3600} Hour`
  if (totalSeconds > 0 && totalSeconds % 60 === 0) return `${totalSeconds / 60} Minute`
  return `${totalSeconds} Second`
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
