const INTL_UNIT = {
  years: "year",
  months: "month",
  days: "day",
  hours: "hour",
  minutes: "minute",
  seconds: "second",
} as const

type UnitKey = keyof typeof INTL_UNIT

const CANDIDATES = [
  "af", "ak", "am", "ar", "as", "az", "be", "bg", "bn", "br", "bs", "ca", "ce", "cs", "cy", "da", "de", "dz", "ee", "el",
  "en", "es", "et", "eu", "fa", "fi", "fo", "fr", "fy", "gd", "gl", "gu", "ha", "he", "hi", "hr", "hu", "hy", "ia", "id",
  "ig", "is", "it", "ja", "jv", "ka", "kk", "km", "kn", "ko", "ks", "ku", "ky", "lb", "lo", "lt", "lv", "mi", "mk", "ml",
  "mn", "mr", "ms", "my", "nb", "ne", "nl", "nn", "no", "oc", "or", "os", "pa", "pl", "pt", "qu", "rm", "ro", "ru", "sc",
  "sd", "se", "si", "sk", "sl", "so", "sq", "sr", "sr-Latn", "sv", "sw", "ta", "te", "th", "ti", "tk", "to", "tr", "ug",
  "uk", "ur", "uz", "vi", "yo", "yue", "zh", "zh-Hant",
]

const formats = new Map<string, Intl.NumberFormat>()

function formatter(lang: string, key: UnitKey): Intl.NumberFormat {
  const cacheKey = `${lang}:${key}`
  const cached = formats.get(cacheKey)
  if (cached) return cached
  const created = new Intl.NumberFormat(lang, { style: "unit", unit: INTL_UNIT[key], unitDisplay: "long" })
  formats.set(cacheKey, created)
  return created
}

function wordFrom(lang: string, key: UnitKey, value: number): string | null {
  try {
    const count = Number.isFinite(value) ? Math.max(0, Math.trunc(Math.abs(value))) : 0
    return formatter(lang, key).formatToParts(count).find((part) => part.type === "unit")?.value ?? null
  } catch {
    return null
  }
}

function localeMatches(requested: string, resolved: string): boolean {
  const asked = requested.toLowerCase()
  const got = resolved.toLowerCase()
  return got === asked || got.startsWith(`${asked}-`) || asked.startsWith(`${got}-`)
}

function realUnitLanguage(code: string): { id: string; words: string[] } | null {
  try {
    const sample = new Intl.NumberFormat(code, { style: "unit", unit: "day", unitDisplay: "long" })
    const id = sample.resolvedOptions().locale
    if (!localeMatches(code, id)) return null
    const words = (Object.keys(INTL_UNIT) as UnitKey[]).map((key) => wordFrom(id, key, 5) ?? "")
    if (words.some((word) => word.length === 0 || /^[a-z]$/i.test(word))) return null
    return { id, words }
  } catch {
    return null
  }
}

function optionLabel(id: string): { label: string; english: string } {
  const english = new Intl.DisplayNames(["en"], { type: "language" }).of(id) ?? id
  let native = english
  try {
    native = new Intl.DisplayNames([id], { type: "language" }).of(id) ?? english
  } catch {
    native = english
  }
  const label = native.toLowerCase() === english.toLowerCase() ? english : `${english} — ${native}`
  return { label, english }
}

function collectLanguages(): { id: string; label: string }[] {
  const seen = new Set<string>()
  const languages: { id: string; label: string; english: string }[] = []
  for (const code of CANDIDATES) {
    const ready = realUnitLanguage(code)
    if (!ready || seen.has(ready.id)) continue
    seen.add(ready.id)
    const names = optionLabel(ready.id)
    languages.push({ id: ready.id, label: names.label, english: names.english })
  }
  languages.sort((left, right) => left.english.localeCompare(right.english, "en"))
  return languages.map(({ id, label }) => ({ id, label }))
}

export const UNIT_LANGUAGES = collectLanguages()

const UNIT_LANGUAGE_IDS = new Set(UNIT_LANGUAGES.map((item) => item.id))

export function unitLanguage(code: string | null): string {
  if (code && UNIT_LANGUAGE_IDS.has(code)) return code
  return "en"
}

export function unitWord(lang: string, key: UnitKey, value: number): string {
  const locale = unitLanguage(lang)
  return wordFrom(locale, key, value) ?? wordFrom("en", key, value) ?? key
}
