import {
  browserTimeZone,
  calendarBetween,
  daysAcrossMonths,
  formatWhen,
  localDate,
  localTime,
  nextJanuaryFirst,
  nextCycle,
  safeZone,
  wallParts,
  zonedToUtc,
  type CalendarParts,
  type RepeatEvery,
} from "@/lib/time"
import { sanitizePhoto, type BackgroundPhoto } from "@/lib/background-photo"
import { unitLanguage, unitWord } from "@/lib/unit-languages"

export type BuilderKind = "countdown" | "countup" | "clock" | "ticker"
export type FinishMode = "stop" | "message" | "hide" | "countup" | "repeat"
export type ButtonPlace = "below" | "above" | "beside"
export type SizeUnit = "px" | "%"
export type LayoutMode = "row" | "col"
export type UnitKey = "years" | "months" | "days" | "hours" | "minutes" | "seconds"

export const UNIT_KEYS: UnitKey[] = ["years", "months", "days", "hours", "minutes", "seconds"]
export type FontId = "system" | "serif" | "mono" | "rounded"
const SKIN_IDS = ["classic", "cards", "horizontal", "text", "banner", "tabs", "circles", "outline", "rings"] as const
export type SkinId = (typeof SKIN_IDS)[number]

export const SKINS: { id: SkinId; label: string }[] = [
  { id: "classic", label: "Classic" },
  { id: "cards", label: "Cards" },
  { id: "horizontal", label: "Horizontal" },
  { id: "text", label: "Text" },
  { id: "banner", label: "Banner" },
  { id: "tabs", label: "Tabs" },
  { id: "circles", label: "Circles" },
  { id: "outline", label: "Outline" },
  { id: "rings", label: "Rings" },
]

export type WidgetConfig = {
  kind: BuilderKind
  name: string
  showName: boolean
  date: string
  time: string
  timezone: string
  finish: FinishMode
  endMessage: string
  repeatEvery: RepeatEvery
  repeatDays: number[]
  font: FontId
  href: string
  button: string
  buttonPlace: ButtonPlace
  buttonColor: string
  buttonTextColor: string
  units: Record<UnitKey, boolean>
  labels: Record<UnitKey, string>
  lang: string
  width: number
  height: number
  pad: number
  widthUnit: SizeUnit
  heightUnit: SizeUnit
  padUnit: SizeUnit
  layout: LayoutMode
  skin: SkinId
  background: string
  backgroundColor: string
  transparent: boolean
  photo: BackgroundPhoto | null
  nameColor: string
  digitColor: string
  lastColor: string
  borderColor: string
  borderWidth: number
  radius: number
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

export function defaultLabels(lang: string): Record<UnitKey, string> {
  return {
    years: unitWord(lang, "years", 5),
    months: unitWord(lang, "months", 5),
    days: unitWord(lang, "days", 5),
    hours: unitWord(lang, "hours", 5),
    minutes: unitWord(lang, "minutes", 5),
    seconds: unitWord(lang, "seconds", 5),
  }
}

export function unitLabel(config: WidgetConfig, key: UnitKey, value: number): string {
  const generic = unitWord(config.lang, key, 5)
  const custom = config.labels[key]
  if (custom && custom !== generic) return custom
  return unitWord(config.lang, key, value)
}

export const NEUTRAL = {
  backgroundColor: "#ffffff",
  nameColor: "#525252",
  digitColor: "#171717",
  lastColor: "#e10600",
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
  { id: "holidays", label: "Holidays", dark: true, image: "linear-gradient(135deg,#166534 0%,#166534 46%,#b91c1c 54%,#7f1d1d 100%)" },
  { id: "sunset", label: "Sunset", image: "linear-gradient(135deg,#9a3412,#f97316 52%,#fdba74)" },
  { id: "movie", label: "Movie", dark: true, premium: true, image: "linear-gradient(180deg,#09090b,#292524 70%,#b45309)" },
  { id: "money", label: "Money", dark: true, image: "linear-gradient(135deg,#022c22,#064e3b 52%,#ca8a04 78%,#fde68a)" },
  { id: "macaroons", label: "Macaroons", premium: true, image: "linear-gradient(135deg,#fce7f3,#ddd6fe 45%,#ccfbf1)" },
]

const NAMES: Record<BuilderKind, string> = {
  countdown: "My countdown",
  countup: "My count up",
  clock: "My clock",
  ticker: "My ticker",
}

export function createConfig(kind: BuilderKind, now = new Date()): WidgetConfig {
  const lang = "en"
  return {
    kind,
    name: NAMES[kind],
    showName: true,
    date: kind === "ticker" || kind === "countup" ? localDate(now) : nextJanuaryFirst(now),
    time: kind === "ticker" || kind === "countup" ? localTime(now) : "00:00",
    timezone: browserTimeZone(),
    finish: "stop",
    endMessage: "This countdown has ended.",
    repeatEvery: "year",
    repeatDays: [],
    font: "system",
    href: "",
    button: "",
    buttonPlace: "below",
    buttonColor: "",
    buttonTextColor: "",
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
    skin: "classic",
    background: "none",
    ...NEUTRAL,
    transparent: false,
    photo: null,
    borderWidth: 0,
    radius: 16,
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

function asRecord(value: unknown): Record<string, unknown> {
  if (value && typeof value === "object" && !Array.isArray(value)) return value as Record<string, unknown>
  return {}
}

function str(value: unknown): string | null {
  return typeof value === "string" && value !== "" ? value : null
}

function flag(value: unknown, fallback: boolean): boolean {
  if (typeof value === "boolean") return value
  if (value === "1" || value === 1) return true
  if (value === "0" || value === 0) return false
  return fallback
}

function numberText(value: unknown): string | null {
  if (typeof value === "number" && Number.isFinite(value)) return String(value)
  if (typeof value === "string" && value.trim() !== "" && Number.isFinite(Number(value))) return value.trim()
  return null
}

function weekdays(value: unknown): number[] {
  const source = Array.isArray(value) ? value.map(String) : typeof value === "string" ? value.split(",") : []
  return [...new Set(source.map((item) => Number(item)).filter((day) => Number.isInteger(day) && day >= 0 && day <= 6))].sort((a, b) => a - b)
}

function hexOrBlank(value: string | null): string {
  return value && /^#[0-9a-fA-F]{6}$/.test(value) ? value : ""
}

function shortText(value: unknown, fallback: string, max: number): string {
  if (typeof value !== "string") return fallback
  const trimmed = value.trim().slice(0, max)
  return trimmed || fallback
}

export function sanitizeConfig(input: unknown, kind: BuilderKind): WidgetConfig {
  const base = createConfig(kind)
  const raw = asRecord(input)
  const lang = unitLanguage(str(raw.lang))
  const labels = defaultLabels(lang)
  const units = asRecord(raw.units)
  const custom = asRecord(raw.labels)
  const background = str(raw.background)
  return {
    kind,
    name: shortText(raw.name, base.name, 80),
    showName: flag(raw.showName, base.showName),
    date: /^\d{4}-\d{2}-\d{2}$/.test(str(raw.date) ?? "") ? str(raw.date)! : base.date,
    time: /^\d{2}:\d{2}$/.test(str(raw.time) ?? "") ? str(raw.time)! : base.time,
    timezone: str(raw.timezone) ? safeZone(str(raw.timezone)!) : base.timezone,
    finish: oneOf(str(raw.finish), ["stop", "message", "hide", "countup", "repeat"] as const, base.finish),
    endMessage: shortText(raw.endMessage, base.endMessage, 160),
    repeatEvery: oneOf(str(raw.repeatEvery), ["day", "week", "month", "year"] as const, base.repeatEvery),
    repeatDays: weekdays(raw.repeatDays),
    font: oneOf(str(raw.font), ["system", "serif", "mono", "rounded"] as const, base.font),
    href: (typeof raw.href === "string" ? raw.href : "").trim().slice(0, 500),
    button: shortText(raw.button, "", 40),
    buttonPlace: oneOf(str(raw.buttonPlace), ["below", "above", "beside"] as const, "below"),
    buttonColor: hexOrBlank(str(raw.buttonColor)),
    buttonTextColor: hexOrBlank(str(raw.buttonTextColor)),
    units: {
      years: flag(units.years, false),
      months: flag(units.months, false),
      days: flag(units.days, true),
      hours: flag(units.hours, true),
      minutes: flag(units.minutes, true),
      seconds: flag(units.seconds, true),
    },
    labels: {
      years: shortText(custom.years, labels.years, 40),
      months: shortText(custom.months, labels.months, 40),
      days: shortText(custom.days, labels.days, 40),
      hours: shortText(custom.hours, labels.hours, 40),
      minutes: shortText(custom.minutes, labels.minutes, 40),
      seconds: shortText(custom.seconds, labels.seconds, 40),
    },
    lang,
    width: num(numberText(raw.width), base.width, 1, 2000),
    height: num(numberText(raw.height), base.height, 1, 2000),
    pad: num(numberText(raw.pad), base.pad, 0, 200),
    widthUnit: oneOf(str(raw.widthUnit), ["px", "%"] as const, base.widthUnit),
    heightUnit: oneOf(str(raw.heightUnit), ["px", "%"] as const, base.heightUnit),
    padUnit: oneOf(str(raw.padUnit), ["px", "%"] as const, base.padUnit),
    layout: oneOf(str(raw.layout), ["row", "col"] as const, base.layout),
    skin: oneOf(str(raw.skin), SKIN_IDS, base.skin),
    background: BACKGROUNDS.some((item) => item.id === background) ? background! : "none",
    backgroundColor: hex(str(raw.backgroundColor), base.backgroundColor),
    transparent: flag(raw.transparent, false),
    photo: sanitizePhoto(raw.photo),
    nameColor: hex(str(raw.nameColor), base.nameColor),
    digitColor: hex(str(raw.digitColor), base.digitColor),
    lastColor: hex(str(raw.lastColor), base.lastColor),
    borderColor: hex(str(raw.borderColor), base.borderColor),
    borderWidth: num(numberText(raw.borderWidth), 0, 0, 40),
    radius: num(numberText(raw.radius), base.radius, 0, 48),
    hour12: flag(raw.hour12, true),
    showDate: flag(raw.showDate, true),
    tickerValue: num(numberText(raw.tickerValue), 0, -1e12, 1e12),
    tickerStep: num(numberText(raw.tickerStep), 1000, 50, 86_400_000),
    tickerDecimals: num(numberText(raw.tickerDecimals), 0, 0, 6),
    thousand: typeof raw.thousand === "string" && raw.thousand !== "" ? raw.thousand.slice(0, 2) : ",",
    decimal: typeof raw.decimal === "string" && raw.decimal !== "" ? raw.decimal.slice(0, 2) : ".",
    tickerUnit: shortText(raw.tickerUnit, "", 40),
    tickerUnitColor: hex(str(raw.tickerUnitColor), base.tickerUnitColor),
    fractionColor: hex(str(raw.fractionColor), base.fractionColor),
  }
}

export function configFromSearch(search: string, kind: BuilderKind): WidgetConfig {
  const base = createConfig(kind)
  const sp = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
  const fromKind = oneOf(param(sp, "kind"), ["countdown", "countup", "clock", "ticker"] as const, kind)
  const lang = unitLanguage(param(sp, "lang"))
  const labels = defaultLabels(lang)
  const config: WidgetConfig = {
    ...base,
    kind: fromKind,
    name: param(sp, "name") ?? base.name,
    showName: bool(param(sp, "showname"), base.showName),
    date: /^\d{4}-\d{2}-\d{2}$/.test(param(sp, "date") ?? "") ? param(sp, "date")! : base.date,
    time: /^\d{2}:\d{2}$/.test(param(sp, "time") ?? "") ? param(sp, "time")! : base.time,
    timezone: param(sp, "tz") ? safeZone(param(sp, "tz")!) : base.timezone,
    finish: oneOf(param(sp, "finish"), ["stop", "message", "hide", "countup", "repeat"] as const, base.finish),
    endMessage: shortText(param(sp, "end"), base.endMessage, 160),
    repeatEvery: oneOf(param(sp, "every"), ["day", "week", "month", "year"] as const, base.repeatEvery),
    repeatDays: weekdays(param(sp, "rdays")),
    font: oneOf(param(sp, "font"), ["system", "serif", "mono", "rounded"] as const, base.font),
    href: param(sp, "href") ?? "",
    button: (param(sp, "btn") ?? "").trim().slice(0, 40),
    buttonPlace: oneOf(param(sp, "bplace"), ["below", "above", "beside"] as const, "below"),
    buttonColor: hexOrBlank(param(sp, "bcol")),
    buttonTextColor: hexOrBlank(param(sp, "btxt")),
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
    skin: oneOf(param(sp, "skin"), SKIN_IDS, base.skin),
    background: BACKGROUNDS.some((item) => item.id === param(sp, "bg")) ? param(sp, "bg")! : "none",
    backgroundColor: hex(param(sp, "bc"), base.backgroundColor),
    transparent: bool(param(sp, "tr"), false),
    nameColor: hex(param(sp, "nc"), base.nameColor),
    digitColor: hex(param(sp, "dc"), base.digitColor),
    lastColor: hex(param(sp, "lc"), base.lastColor),
    borderColor: hex(param(sp, "brc"), base.borderColor),
    borderWidth: num(param(sp, "bw"), 0, 0, 40),
    radius: num(param(sp, "rad"), base.radius, 0, 48),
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
  setIf(sp, "end", config.endMessage, fresh.endMessage)
  setIf(sp, "every", config.repeatEvery, fresh.repeatEvery)
  if (config.repeatDays.length) sp.set("rdays", config.repeatDays.join(","))
  setIf(sp, "font", config.font, fresh.font)
  if (config.href) sp.set("href", config.href)
  if (config.button) sp.set("btn", config.button)
  setIf(sp, "bplace", config.buttonPlace, "below")
  if (config.buttonColor) sp.set("bcol", config.buttonColor)
  if (config.buttonTextColor) sp.set("btxt", config.buttonTextColor)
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
  setIf(sp, "skin", config.skin, "classic")
  setIf(sp, "bg", config.background, "none")
  setIf(sp, "bc", config.backgroundColor, NEUTRAL.backgroundColor)
  if (config.transparent) sp.set("tr", "1")
  setIf(sp, "nc", config.nameColor, NEUTRAL.nameColor)
  setIf(sp, "dc", config.digitColor, NEUTRAL.digitColor)
  setIf(sp, "lc", config.lastColor, NEUTRAL.lastColor)
  setIf(sp, "brc", config.borderColor, NEUTRAL.borderColor)
  if (config.borderWidth) sp.set("bw", String(config.borderWidth))
  setIf(sp, "rad", String(config.radius), "16")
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

export function timerPath(kind: BuilderKind, id: string): string {
  const segment = kind === "countdown" ? "countdown" : kind
  return `/${segment}/${id}`
}

const embedSlotStyle =
  "display:block; position:relative; width:100%; height:180px; margin:0 auto; overflow:hidden; text-decoration:none;"

export type EmbedPlace = "inline" | "top" | "bottom" | "float" | "section"

export function activityScript(origin: string, id: string, place: EmbedPlace = "inline"): string {
  const safeId = escapeAttr(id)
  const placeAttr = place === "inline" ? "" : ` data-place="${place}"`
  return `<script>(function(d, s, id) { var js, pjs = d.getElementsByTagName(s)[0]; if (d.getElementById(id)) return; js = d.createElement(s); js.id = id; js.async = true; js.src = "${origin}/embed.js"; pjs.parentNode.insertBefore(js, pjs); }(document, "script", "countdownwidget-sdk"));</script><a data-id="${safeId}"${placeAttr} class="countdownwidget" style="${embedSlotStyle}" href="${origin}/embed/${safeId}">Countdown</a>`
}

export function activityIframe(origin: string, id: string): string {
  const src = escapeAttr(`${origin}/embed/${id}`)
  return `<iframe src="${src}" title="Countdown" style="border:0; width:100%; height:180px"></iframe>\n<script>window.addEventListener("message",function(e){var d=e.data;if(!d||d.source!=="countdownwidget"||typeof d.height!=="number")return;var list=document.getElementsByTagName("iframe");for(var i=0;i<list.length;i++){if(list[i].contentWindow===e.source)list[i].style.height=Math.ceil(d.height)+"px";}});</script>`
}

export function activityEmail(config: WidgetConfig, shareUrl: string): string {
  const when = formatWhen(zonedToUtc(config.date, config.time, config.timezone), config.timezone)
  const title =
    config.kind === "countup" ? "Counting since" : config.kind === "clock" ? "Clock" : config.kind === "ticker" ? "Ticker from" : "Ends"
  return `<p><strong>${escapeAttr(config.name)}</strong></p>\n<p>${escapeAttr(title)} ${escapeAttr(when)} (${escapeAttr(config.timezone)}).</p>\n<p><a href="${escapeAttr(shareUrl)}">Open the live timer</a></p>\n<p>Email cannot run the live seconds or show an animated countdown. The time above is the fixed moment, and the link opens the live timer.</p>`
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
    const next = nextCycle(config.date, config.time, config.timezone, config.repeatEvery, config.repeatDays, now)
    if (next <= now) return null
    return { from: now, to: next }
  }
  if (config.finish === "countup" && now > pinned) return { from: pinned, to: now }
  if (now >= pinned) return null
  return { from: now, to: pinned }
}

export function countdownEnded(config: WidgetConfig, now: number): boolean {
  if (config.kind !== "countdown" || config.finish === "repeat" || config.finish === "countup") return false
  return now >= zonedToUtc(config.date, config.time, config.timezone)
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

export function countdownTitle(config: WidgetConfig, now: number): string {
  const parts = splitUnits(config, now)
  const clock = parts.length === 0 ? "00" : parts.map((part) => String(part.value).padStart(2, "0")).join(":")
  return `[${clock}]`
}

export function countdownSeconds(config: WidgetConfig, now: number): { seconds: number; up: boolean } {
  const start = zonedToUtc(config.date, config.time, config.timezone)
  if (config.kind === "countup") {
    return { seconds: Math.max(0, Math.floor((now - start) / 1000)), up: true }
  }
  if (config.finish === "repeat") {
    const next = nextCycle(config.date, config.time, config.timezone, config.repeatEvery, config.repeatDays, now)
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
