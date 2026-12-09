import {
  browserTimeZone,
  calendarBetween,
  daysAcrossMonths,
  formatWhen,
  localDate,
  localTime,
  nextJanuaryFirst,
  nextOccurrence,
  safeZone,
  wallParts,
  zonedToUtc,
  type CalendarParts,
  type RepeatEvery,
} from "@/lib/time"

export type BuilderKind = "countdown" | "countup" | "clock" | "ticker"
export type FinishMode = "stop" | "countup" | "repeat"
export type SizeUnit = "px" | "%"
export type LayoutMode = "row" | "col"
export type Lang = "en" | "es" | "fr" | "de" | "pt" | "zh" | "ja" | "ko"
export type UnitKey = "years" | "months" | "days" | "hours" | "minutes" | "seconds"

export const UNIT_KEYS: UnitKey[] = ["years", "months", "days", "hours", "minutes", "seconds"]
export type FontId = "system" | "serif" | "mono" | "rounded"

export type WidgetConfig = {
  kind: BuilderKind
  name: string
  showName: boolean
  date: string
  time: string
  timezone: string
  finish: FinishMode
  repeatEvery: RepeatEvery
  font: FontId
  href: string
  units: Record<UnitKey, boolean>
  labels: Record<UnitKey, string>
  lang: Lang
  width: number
  height: number
  pad: number
  widthUnit: SizeUnit
  heightUnit: SizeUnit
  padUnit: SizeUnit
  layout: LayoutMode
  background: string
  backgroundColor: string
  transparent: boolean
  nameColor: string
  digitColor: string
  lastColor: string
  borderColor: string
  borderWidth: number
  hour12: boolean
  showDate: boolean
  tickerValue: number
  tickerStep: number
  tickerDecimals: number
  thousand: string
  decimal: string
  tickerUnit: string
  tickerUnitColor: string
  fractionColor: string
}

export const LANGS: { id: Lang; label: string }[] = [
  { id: "en", label: "English" },
  { id: "es", label: "Español" },
  { id: "fr", label: "Français" },
  { id: "de", label: "Deutsch" },
  { id: "pt", label: "Português" },
  { id: "zh", label: "中文" },
  { id: "ja", label: "日本語" },
  { id: "ko", label: "한국어" },
]

const WORD: Record<Lang, Record<UnitKey, { one: string; other: string }>> = {
  en: {
    years: { one: "year", other: "years" },
    months: { one: "month", other: "months" },
    days: { one: "day", other: "days" },
    hours: { one: "hour", other: "hours" },
    minutes: { one: "minute", other: "minutes" },
    seconds: { one: "second", other: "seconds" },
  },
  es: {
    years: { one: "año", other: "años" },
    months: { one: "mes", other: "meses" },
    days: { one: "día", other: "días" },
    hours: { one: "hora", other: "horas" },
    minutes: { one: "minuto", other: "minutos" },
    seconds: { one: "segundo", other: "segundos" },
  },
  fr: {
    years: { one: "an", other: "ans" },
    months: { one: "mois", other: "mois" },
    days: { one: "jour", other: "jours" },
    hours: { one: "heure", other: "heures" },
    minutes: { one: "minute", other: "minutes" },
    seconds: { one: "seconde", other: "secondes" },
  },
  de: {
    years: { one: "Jahr", other: "Jahre" },
    months: { one: "Monat", other: "Monate" },
    days: { one: "Tag", other: "Tage" },
    hours: { one: "Stunde", other: "Stunden" },
    minutes: { one: "Minute", other: "Minuten" },
    seconds: { one: "Sekunde", other: "Sekunden" },
  },
  pt: {
    years: { one: "ano", other: "anos" },
    months: { one: "mês", other: "meses" },
    days: { one: "dia", other: "dias" },
    hours: { one: "hora", other: "horas" },
    minutes: { one: "minuto", other: "minutos" },
    seconds: { one: "segundo", other: "segundos" },
  },
  zh: {
    years: { one: "年", other: "年" },
    months: { one: "月", other: "月" },
    days: { one: "天", other: "天" },
    hours: { one: "小时", other: "小时" },
    minutes: { one: "分钟", other: "分钟" },
    seconds: { one: "秒", other: "秒" },
  },
  ja: {
    years: { one: "年", other: "年" },
    months: { one: "か月", other: "か月" },
    days: { one: "日", other: "日" },
    hours: { one: "時間", other: "時間" },
    minutes: { one: "分", other: "分" },
    seconds: { one: "秒", other: "秒" },
  },
  ko: {
    years: { one: "년", other: "년" },
    months: { one: "개월", other: "개월" },
    days: { one: "일", other: "일" },
    hours: { one: "시간", other: "시간" },
    minutes: { one: "분", other: "분" },
    seconds: { one: "초", other: "초" },
  },
}

export function defaultLabels(lang: Lang): Record<UnitKey, string> {
  return {
    years: WORD[lang].years.other,
    months: WORD[lang].months.other,
    days: WORD[lang].days.other,
    hours: WORD[lang].hours.other,
    minutes: WORD[lang].minutes.other,
    seconds: WORD[lang].seconds.other,
  }
}

export function unitLabel(config: WidgetConfig, key: UnitKey, value: number): string {
  const words = WORD[config.lang][key]
  const custom = config.labels[key]
  if (custom && custom !== words.other) return custom
  return value === 1 ? words.one : words.other
}

export const NEUTRAL = {
  backgroundColor: "#ffffff",
  nameColor: "#525252",
  digitColor: "#171717",
  lastColor: "#171717",
  borderColor: "#e5e5e5",
}

export const BACKGROUNDS: {
  id: string
  label: string
  dark?: boolean
  premium?: boolean
  image?: string
}[] = [
  { id: "none", label: "None" },
  { id: "launch", label: "Launch", dark: true, image: "linear-gradient(135deg,#0f172a,#312e81 55%,#7c3aed)" },
  { id: "stars", label: "Stars", dark: true, image: "radial-gradient(circle at 20% 20%,#fff 0 1px,transparent 1.5px),radial-gradient(circle at 70% 40%,#fff 0 1px,transparent 1.5px),radial-gradient(circle at 40% 80%,#fff 0 1px,transparent 1.5px),linear-gradient(160deg,#020617,#1e1b4b)" },
  { id: "love", label: "Love", image: "linear-gradient(135deg,#ffe4e6,#fb7185 45%,#9f1239)" },
  { id: "holidays", label: "Holidays", dark: true, image: "linear-gradient(145deg,#14532d,#166534 40%,#7f1d1d)" },
  { id: "movie", label: "Movie", dark: true, premium: true, image: "linear-gradient(180deg,#09090b,#292524 70%,#b45309)" },
  { id: "money", label: "Money", dark: true, image: "linear-gradient(135deg,#052e16,#15803d 60%,#bbf7d0)" },
  { id: "macaroons", label: "Macaroons", premium: true, image: "linear-gradient(135deg,#fce7f3,#ddd6fe 45%,#ccfbf1)" },
]

const NAMES: Record<BuilderKind, string> = {
  countdown: "My countdown",
  countup: "My count up",
  clock: "My clock",
  ticker: "My ticker",
}

export function createConfig(kind: BuilderKind, now = new Date()): WidgetConfig {
  const lang: Lang = "en"
  return {
    kind,
    name: NAMES[kind],
    showName: true,
    date: kind === "ticker" || kind === "countup" ? localDate(now) : nextJanuaryFirst(now),
    time: kind === "ticker" || kind === "countup" ? localTime(now) : "00:00",
    timezone: browserTimeZone(),
    finish: "stop",
    repeatEvery: "year",
    font: "system",
    href: "",
    units: { years: false, months: false, days: true, hours: true, minutes: true, seconds: true },
    labels: defaultLabels(lang),
    lang,
    width: 100,
    height: 180,
    pad: 16,
    widthUnit: "%",
    heightUnit: "px",
    padUnit: "px",
    layout: "row",
    background: "none",
    ...NEUTRAL,
    transparent: false,
    borderWidth: 0,
    hour12: true,
    showDate: true,
    tickerValue: 0,
    tickerStep: 1000,
    tickerDecimals: 0,
    thousand: ",",
    decimal: ".",
    tickerUnit: "",
    tickerUnitColor: NEUTRAL.nameColor,
    fractionColor: "#737373",
  }
}

function param(sp: URLSearchParams, key: string): string | null {
  const value = sp.get(key)
  return value === null || value === "" ? null : value
}

function bool(value: string | null, fallback: boolean): boolean {
  if (value === "1") return true
  if (value === "0") return false
  return fallback
}

function num(value: string | null, fallback: number, min: number, max: number): number {
  if (value === null) return fallback
  const parsed = Number(value)
  if (!Number.isFinite(parsed)) return fallback
  return Math.min(max, Math.max(min, parsed))
}

function hex(value: string | null, fallback: string): string {
  if (value && /^#[0-9a-fA-F]{6}$/.test(value)) return value
  return fallback
}

function oneOf<T extends string>(value: string | null, allowed: readonly T[], fallback: T): T {
  if (value && (allowed as readonly string[]).includes(value)) return value as T
  return fallback
}

export function configFromSearch(search: string, kind: BuilderKind): WidgetConfig {
  const base = createConfig(kind)
  const sp = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
  const fromKind = oneOf(param(sp, "kind"), ["countdown", "countup", "clock", "ticker"] as const, kind)
  const lang = oneOf(param(sp, "lang"), LANGS.map((item) => item.id), base.lang)
  const labels = defaultLabels(lang)
  const config: WidgetConfig = {
    ...base,
    kind: fromKind,
    name: param(sp, "name") ?? base.name,
    showName: bool(param(sp, "showname"), base.showName),
    date: /^\d{4}-\d{2}-\d{2}$/.test(param(sp, "date") ?? "") ? param(sp, "date")! : base.date,
    time: /^\d{2}:\d{2}$/.test(param(sp, "time") ?? "") ? param(sp, "time")! : base.time,
    timezone: param(sp, "tz") ? safeZone(param(sp, "tz")!) : base.timezone,
    finish: oneOf(param(sp, "finish"), ["stop", "countup", "repeat"] as const, base.finish),
    repeatEvery: oneOf(param(sp, "every"), ["day", "week", "month", "year"] as const, base.repeatEvery),
    font: oneOf(param(sp, "font"), ["system", "serif", "mono", "rounded"] as const, base.font),
    href: param(sp, "href") ?? "",
    units: {
      years: bool(param(sp, "uy"), false),
      months: bool(param(sp, "umo"), false),
      days: bool(param(sp, "ud"), true),
      hours: bool(param(sp, "uh"), true),
      minutes: bool(param(sp, "um"), true),
      seconds: bool(param(sp, "us"), true),
    },
    labels: {
      years: param(sp, "ly") ?? labels.years,
      months: param(sp, "lmo") ?? labels.months,
      days: param(sp, "ld") ?? labels.days,
      hours: param(sp, "lh") ?? labels.hours,
      minutes: param(sp, "lm") ?? labels.minutes,
      seconds: param(sp, "ls") ?? labels.seconds,
    },
    lang,
    width: num(param(sp, "w"), base.width, 1, 2000),
    height: num(param(sp, "h"), base.height, 1, 2000),
    pad: num(param(sp, "pad"), base.pad, 0, 200),
    widthUnit: oneOf(param(sp, "wu"), ["px", "%"] as const, base.widthUnit),
    heightUnit: oneOf(param(sp, "hu"), ["px", "%"] as const, base.heightUnit),
    padUnit: oneOf(param(sp, "pu"), ["px", "%"] as const, base.padUnit),
    layout: oneOf(param(sp, "layout"), ["row", "col"] as const, base.layout),
    background: BACKGROUNDS.some((item) => item.id === param(sp, "bg")) ? param(sp, "bg")! : "none",
    backgroundColor: hex(param(sp, "bc"), base.backgroundColor),
    transparent: bool(param(sp, "tr"), false),
    nameColor: hex(param(sp, "nc"), base.nameColor),
    digitColor: hex(param(sp, "dc"), base.digitColor),
    lastColor: hex(param(sp, "lc"), base.lastColor),
    borderColor: hex(param(sp, "brc"), base.borderColor),
    borderWidth: num(param(sp, "bw"), 0, 0, 40),
    hour12: bool(param(sp, "h12"), true),
    showDate: bool(param(sp, "showdate"), true),
    tickerValue: num(param(sp, "value"), 0, -1e12, 1e12),
    tickerStep: num(param(sp, "step"), 1000, 50, 86_400_000),
    tickerDecimals: num(param(sp, "decimals"), 0, 0, 6),
    thousand: (param(sp, "thou") ?? ",").slice(0, 2),
    decimal: (param(sp, "dec") ?? ".").slice(0, 2),
    tickerUnit: param(sp, "unit") ?? "",
    tickerUnitColor: hex(param(sp, "uc"), base.tickerUnitColor),
    fractionColor: hex(param(sp, "fc"), base.fractionColor),
  }
  return config
}

function setIf(sp: URLSearchParams, key: string, value: string, fallback: string) {
  if (value !== fallback) sp.set(key, value)
}

export function configToSearch(config: WidgetConfig, embed = false): string {
  const fresh = createConfig(config.kind)
  const sp = new URLSearchParams()
  if (embed) sp.set("kind", config.kind)
  sp.set("name", config.name)
  sp.set("date", config.date)
  sp.set("time", config.time)
  sp.set("tz", config.timezone)
  setIf(sp, "showname", config.showName ? "1" : "0", "1")
  setIf(sp, "finish", config.finish, fresh.finish)
  setIf(sp, "every", config.repeatEvery, fresh.repeatEvery)
  setIf(sp, "font", config.font, fresh.font)
  if (config.href) sp.set("href", config.href)
  if (config.units.years) sp.set("uy", "1")
  if (config.units.months) sp.set("umo", "1")
  if (!config.units.days) sp.set("ud", "0")
  if (!config.units.hours) sp.set("uh", "0")
  if (!config.units.minutes) sp.set("um", "0")
  if (!config.units.seconds) sp.set("us", "0")
  const labels = defaultLabels(config.lang)
  setIf(sp, "lang", config.lang, "en")
  setIf(sp, "ly", config.labels.years, labels.years)
  setIf(sp, "lmo", config.labels.months, labels.months)
  setIf(sp, "ld", config.labels.days, labels.days)
  setIf(sp, "lh", config.labels.hours, labels.hours)
  setIf(sp, "lm", config.labels.minutes, labels.minutes)
  setIf(sp, "ls", config.labels.seconds, labels.seconds)
  setIf(sp, "w", String(config.width), "100")
  setIf(sp, "wu", config.widthUnit, "%")
  setIf(sp, "h", String(config.height), "180")
  setIf(sp, "hu", config.heightUnit, "px")
  setIf(sp, "pad", String(config.pad), "16")
  setIf(sp, "pu", config.padUnit, "px")
  setIf(sp, "layout", config.layout, "row")
  setIf(sp, "bg", config.background, "none")
  setIf(sp, "bc", config.backgroundColor, NEUTRAL.backgroundColor)
  if (config.transparent) sp.set("tr", "1")
  setIf(sp, "nc", config.nameColor, NEUTRAL.nameColor)
  setIf(sp, "dc", config.digitColor, NEUTRAL.digitColor)
  setIf(sp, "lc", config.lastColor, NEUTRAL.lastColor)
  setIf(sp, "brc", config.borderColor, NEUTRAL.borderColor)
  if (config.borderWidth) sp.set("bw", String(config.borderWidth))
  setIf(sp, "h12", config.hour12 ? "1" : "0", "1")
  setIf(sp, "showdate", config.showDate ? "1" : "0", "1")
  if (config.tickerValue) sp.set("value", String(config.tickerValue))
  setIf(sp, "step", String(config.tickerStep), "1000")
  if (config.tickerDecimals) sp.set("decimals", String(config.tickerDecimals))
  setIf(sp, "thou", config.thousand, ",")
  setIf(sp, "dec", config.decimal, ".")
  if (config.tickerUnit) sp.set("unit", config.tickerUnit)
  setIf(sp, "uc", config.tickerUnitColor, NEUTRAL.nameColor)
  setIf(sp, "fc", config.fractionColor, "#737373")
  return sp.toString()
}

export function toolPath(kind: BuilderKind): string {
  if (kind === "countdown") return "/"
  return `/${kind}`
}

export function safeHttpUrl(value: string): string | null {
  try {
    const url = new URL(value)
    if (url.protocol === "https:" || url.protocol === "http:") return url.toString()
  } catch {
    return null
  }
  return null
}

function escapeAttr(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/"/g, "&quot;")
    .replace(/</g, "&lt;")
}

export function scriptEmbed(origin: string, config: WidgetConfig): string {
  const sp = new URLSearchParams(configToSearch(config, true))
  const attrs = [...sp.entries()]
    .map(([key, value]) => `data-${key}="${escapeAttr(value)}"`)
    .join(" ")
  return `<script src="${origin}/embed.js" defer></script>\n<div class="countdownwidget" ${attrs}></div>`
}

export function iframeEmbed(origin: string, config: WidgetConfig): string {
  const src = `${origin}/embed?${configToSearch(config, true)}`
  const width = `${config.width}${config.widthUnit}`
  const height = `${config.height}${config.heightUnit}`
  return `<iframe src="${escapeAttr(src)}" title="${escapeAttr(config.name)}" width="${width}" height="${height}" style="border:0"></iframe>`
}

export function emailEmbed(config: WidgetConfig, shareUrl: string): string {
  const when = formatWhen(zonedToUtc(config.date, config.time, config.timezone), config.timezone)
  const title =
    config.kind === "countup" ? "Counting since" : config.kind === "clock" ? "Clock" : config.kind === "ticker" ? "Ticker from" : "Ends"
  return `<p><strong>${escapeAttr(config.name)}</strong></p>\n<p>${escapeAttr(title)} ${escapeAttr(when)}</p>\n<p><a href="${escapeAttr(shareUrl)}">Open the live timer</a></p>\n<p>Email cannot run the live seconds. The link opens the timer on the web.</p>`
}

export type UnitPart = { key: UnitKey; value: number }

function countBounds(config: WidgetConfig, now: number): { from: number; to: number } | null {
  const pinned = zonedToUtc(config.date, config.time, config.timezone)
  if (config.kind === "countup") {
    if (now <= pinned) return null
    return { from: pinned, to: now }
  }
  if (config.finish === "repeat") {
    const next = nextOccurrence(config.date, config.time, config.timezone, config.repeatEvery, now)
    if (next <= now) return null
    return { from: now, to: next }
  }
  if (config.finish === "countup" && now > pinned) return { from: pinned, to: now }
  if (now >= pinned) return null
  return { from: now, to: pinned }
}

function splitBySeconds(totalSeconds: number, shown: UnitKey[]): UnitPart[] {
  const size: Record<UnitKey, number> = { years: 0, months: 0, days: 86400, hours: 3600, minutes: 60, seconds: 1 }
  let rest = Math.max(0, Math.floor(totalSeconds))
  return shown.map((key, index) => {
    if (index === shown.length - 1) return { key, value: Math.floor(rest / size[key]) }
    const value = Math.floor(rest / size[key])
    rest -= value * size[key]
    return { key, value }
  })
}

export function splitUnits(config: WidgetConfig, now: number): UnitPart[] {
  const shown = UNIT_KEYS.filter((key) => config.units[key])
  const bounds = countBounds(config, now)
  if (!bounds) return shown.map((key) => ({ key, value: 0 }))
  if (!config.units.years && !config.units.months) {
    return splitBySeconds(Math.floor((bounds.to - bounds.from) / 1000), shown)
  }
  const start = wallParts(bounds.from, config.timezone)
  const parts: CalendarParts = calendarBetween(start, wallParts(bounds.to, config.timezone))
  if (!config.units.years) {
    parts.months += parts.years * 12
    parts.years = 0
  }
  if (!config.units.months) {
    parts.days += daysAcrossMonths(start, parts.years, parts.months)
    parts.months = 0
  }
  if (!config.units.days) {
    parts.hours += parts.days * 24
    parts.days = 0
  }
  if (!config.units.hours) {
    parts.minutes += parts.hours * 60
    parts.hours = 0
  }
  if (!config.units.minutes) {
    parts.seconds += parts.minutes * 60
    parts.minutes = 0
  }
  return shown.map((key) => ({ key, value: parts[key] }))
}

const TITLE_UNIT: Record<UnitKey, string> = {
  years: "y",
  months: "mo",
  days: "d",
  hours: "h",
  minutes: "m",
  seconds: "s",
}

export function countdownTitle(config: WidgetConfig, now: number): string {
  const parts = splitUnits(config, now)
  if (parts.length === 0) return "0"
  return parts.map((part) => `${String(part.value).padStart(2, "0")}${TITLE_UNIT[part.key]}`).join(" ")
}

export function countdownSeconds(config: WidgetConfig, now: number): { seconds: number; up: boolean } {
  const start = zonedToUtc(config.date, config.time, config.timezone)
  if (config.kind === "countup") {
    return { seconds: Math.max(0, Math.floor((now - start) / 1000)), up: true }
  }
  if (config.finish === "repeat") {
    const next = nextOccurrence(config.date, config.time, config.timezone, config.repeatEvery, now)
    return { seconds: Math.max(0, Math.floor((next - now) / 1000)), up: false }
  }
  if (config.finish === "countup" && now > start) {
    return { seconds: Math.floor((now - start) / 1000), up: true }
  }
  return { seconds: Math.max(0, Math.floor((start - now) / 1000)), up: false }
}

export function tickerNumber(config: WidgetConfig, now: number): { whole: string; fraction: string } {
  const start = zonedToUtc(config.date, config.time, config.timezone)
  const steps = Math.max(0, Math.floor((now - start) / config.tickerStep))
  const value = config.tickerValue + steps
  const negative = value < 0
  const fixed = Math.abs(value).toFixed(config.tickerDecimals)
  const [integer, fraction] = fixed.split(".")
  const grouped = integer.replace(/\B(?=(\d{3})+(?!\d))/g, config.thousand || ",")
  const whole = `${negative ? "-" : ""}${grouped}`
  if (!config.tickerDecimals || fraction === undefined) return { whole, fraction: "" }
  return { whole, fraction: `${config.decimal || "."}${fraction}` }
}
