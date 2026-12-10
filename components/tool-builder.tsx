"use client"

import { use, useEffect, useMemo, useState, type ReactNode } from "react"
import Link from "next/link"
import { browser } from "react-dom"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Checkbox } from "@/components/ui/checkbox"
import { Input } from "@/components/ui/input"
import { RadioGroup, RadioGroupItem } from "@/components/ui/radio-group"
import { Switch } from "@/components/ui/switch"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Textarea } from "@/components/ui/textarea"
import { makeCounter } from "@/lib/counter-actions"
import type { MadeTimer } from "@/lib/counters"
import { PlatformMarks } from "@/components/platform-marks"
import { builderPlatforms, helpGuide } from "@/lib/help-guides"
import { fixedMoment, formatWhen, listTimeZones, nextCycle, zonedToUtc } from "@/lib/time"
import { UNIT_LANGUAGES } from "@/lib/unit-languages"
import {
  BACKGROUNDS,
  NEUTRAL,
  activityEmail,
  activityIframe,
  activityScript,
  type EmbedPlace,
  configFromSearch,
  createConfig,
  defaultLabels,
  UNIT_KEYS,
  countdownTitle,
  safeHttpUrl,
  type BuilderKind,
  type SkinId,
  type WidgetConfig,
} from "@/lib/widget"
import { activeThemeId, stylePatch, stylePreset, themesFor, type SavedLook } from "@/lib/timer-templates"
import { WidgetView } from "@/components/widget-view"

const field = "border-transparent bg-muted"

const MAKE: Record<BuilderKind, string> = {
  countdown: "MAKE COUNTDOWN",
  countup: "MAKE COUNT UP",
  clock: "MAKE CLOCK",
  ticker: "MAKE TICKER",
}

const SAVE: Record<BuilderKind, string> = {
  countdown: "SAVE COUNTDOWN",
  countup: "SAVE COUNT UP",
  clock: "SAVE CLOCK",
  ticker: "SAVE TICKER",
}

function Field({ label, children }: { label: string; children: ReactNode }) {
  return (
    <label className="grid gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      {children}
    </label>
  )
}

function SkinMark({ id }: { id: SkinId }) {
  if (id === "classic" || id === "horizontal") return <span className="flex h-8 w-full items-center justify-center text-sm font-semibold tracking-tight">12:05</span>
  if (id === "text") return <span className="flex h-8 w-full items-center justify-center text-center text-xs leading-tight">12 days 4 hours</span>
  if (id === "banner") {
    return (
      <span className="flex h-8 w-full items-center justify-center gap-2 text-xs font-semibold">
        <span className="truncate">Name</span>
        <span>12:05</span>
      </span>
    )
  }
  if (id === "rings") {
    return (
      <span className="flex h-8 w-full items-center justify-center gap-1">
        {Array.from({ length: 4 }, (_, index) => (
          <span key={index} className="size-2.5 rounded-full border-2 border-current" />
        ))}
      </span>
    )
  }
  const shape = id === "circles" ? "size-2.5 rounded-full" : id === "outline" ? "h-2.5 w-5 rounded-[3px]" : "size-2.5 rounded-[3px]"
  return (
    <span className="flex h-8 w-full items-center justify-center gap-1">
      {Array.from({ length: 4 }, (_, index) => (
        <span key={index} className="flex flex-col items-center gap-0.5">
          {id === "tabs" ? <span className="h-0.5 w-2.5 bg-current opacity-50" /> : null}
          <span className={`${shape} bg-current`} />
        </span>
      ))}
    </span>
  )
}

function SceneMark({ patch }: { patch: Partial<WidgetConfig> }) {
  const skin = patch.skin ?? "classic"
  return (
    <span className="flex h-8 w-full items-center justify-center overflow-hidden rounded-md px-1.5" style={{ background: patch.backgroundColor ?? "#ffffff", color: patch.digitColor ?? "#171717" }}>
      <SkinMark id={skin} />
    </span>
  )
}

function zoneGroups(zones: string[]) {
  const groups: { label: string; zones: string[] }[] = []
  for (const zone of zones) {
    const label = zone.includes("/") ? zone.slice(0, zone.indexOf("/")) : "Other"
    const group = groups.find((item) => item.label === label)
    if (group) group.zones.push(zone)
    else groups.push({ label, zones: [zone] })
  }
  return groups
}

function Choice({
  label,
  value,
  current,
  onChange,
  options,
}: {
  label: string
  value: string
  current: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
}) {
  return (
    <Field label={label}>
      <RadioGroup value={current} onValueChange={(next) => onChange(String(next))} className="flex flex-wrap gap-3">
        {options.map((option) => (
          <label key={option.value} className="flex items-center gap-2 text-sm font-normal">
            <RadioGroupItem value={option.value} />
            {option.label}
          </label>
        ))}
      </RadioGroup>
      <span className="sr-only">{value}</span>
    </Field>
  )
}

export function ToolBuilder({
  kind,
  initial = null,
  editId = null,
  lifetime = false,
}: {
  kind: BuilderKind
  initial?: WidgetConfig | null
  editId?: string | null
  lifetime?: boolean
}) {
  use(browser("The builder reads the share link and this browser's time zone."))
  const [config, setConfig] = useState(() => {
    const params = new URLSearchParams(window.location.search)
    const fromSearch = configFromSearch(window.location.search, kind)
    const hasSetup = ["date", "time", "tz", "name"].some((key) => params.has(key))
    if (!hasSetup) {
      try {
        const raw = sessionStorage.getItem(`cw-draft:${kind}:${editId ?? "new"}`)
        if (raw) {
          const draft = JSON.parse(raw) as Partial<WidgetConfig>
          if (draft?.kind === kind) return { ...createConfig(kind), ...draft, kind }
        }
      } catch {
        // A broken draft falls through to the saved timer or the default example.
      }
    }
    return initial ?? fromSearch
  })
  const [now, setNow] = useState(() => Date.now())
  const [previewEnd, setPreviewEnd] = useState(false)
  const [previewDevice, setPreviewDevice] = useState<(typeof PREVIEW_FRAMES)[number]["id"] | "custom">("desktop")
  const [previewCustom, setPreviewCustom] = useState(640)
  const [savedLooks, setSavedLooks] = useState<SavedLook[]>([])
  const [lookName, setLookName] = useState("")
  const [method, setMethod] = useState("script")
  const [embedPlace, setEmbedPlace] = useState<EmbedPlace>("inline")
  const [copied, setCopied] = useState("")
  const [made, setMade] = useState<MadeTimer | null>(null)
  const [making, setMaking] = useState(false)
  const [makeError, setMakeError] = useState("")
  const [zoneQuery, setZoneQuery] = useState("")
  const [langQuery, setLangQuery] = useState("")
  const [imageNotice, setImageNotice] = useState(false)
  const [uploading, setUploading] = useState(false)
  const [imageError, setImageError] = useState("")
  const [editLabels, setEditLabels] = useState(false)

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    try {
      const raw = localStorage.getItem("cw-looks")
      if (!raw) return
      const parsed = JSON.parse(raw) as SavedLook[]
      if (Array.isArray(parsed)) setSavedLooks(parsed.filter((look) => look && typeof look.id === "string" && typeof look.name === "string" && look.patch))
    } catch {
      // Styles still apply when stored looks cannot be read.
    }
  }, [])

  useEffect(() => {
    try {
      sessionStorage.setItem(`cw-draft:${kind}:${editId ?? "new"}`, JSON.stringify(config))
    } catch {
      // The preview still works when this browser refuses storage.
    }
  }, [config, kind, editId])

  useEffect(() => {
    if (kind !== "countdown") return
    let original: string | null = null
    let showTime = false
    let timer = 0

    function restore() {
      window.clearInterval(timer)
      timer = 0
      showTime = false
      if (original !== null) document.title = original
    }

    function paint() {
      if (original === null) original = document.title
      showTime = !showTime
      document.title = showTime ? `${countdownTitle(config, Date.now())} ${original}` : original
    }

    function start() {
      if (timer) return
      paint()
      timer = window.setInterval(paint, 1000)
    }

    function onFocus() {
      restore()
    }

    function onBlur() {
      start()
    }

    function onVisibility() {
      if (document.hidden) start()
      else restore()
    }

    window.addEventListener("blur", onBlur)
    window.addEventListener("focus", onFocus)
    document.addEventListener("visibilitychange", onVisibility)
    if (document.hidden || !document.hasFocus()) start()
    return () => {
      restore()
      window.removeEventListener("blur", onBlur)
      window.removeEventListener("focus", onFocus)
      document.removeEventListener("visibilitychange", onVisibility)
    }
  }, [kind, config])

  function patch(partial: Partial<WidgetConfig>) {
    setConfig((current) => ({ ...current, ...partial }))
  }

  function restoreAppearance() {
    patch({
      skin: "classic",
      font: "system",
      background: "none",
      photo: null,
      transparent: false,
      backgroundColor: NEUTRAL.backgroundColor,
      nameColor: NEUTRAL.nameColor,
      digitColor: NEUTRAL.digitColor,
      lastColor: NEUTRAL.lastColor,
      borderColor: NEUTRAL.borderColor,
      borderWidth: 0,
      radius: 16,
    })
  }

  function rememberLooks(next: SavedLook[]) {
    setSavedLooks(next)
    try {
      localStorage.setItem("cw-looks", JSON.stringify(next))
    } catch {
      // The current timer stays changed even if the look cannot be stored.
    }
  }

  function saveLook() {
    const name = lookName.trim().slice(0, 40)
    if (!name) return
    const id = typeof crypto.randomUUID === "function" ? crypto.randomUUID() : String(Date.now())
    rememberLooks([{ id, name, patch: stylePatch(config) }, ...savedLooks].slice(0, 20))
    setLookName("")
  }

  const languages = useMemo(() => {
    const query = langQuery.trim().toLowerCase()
    const filtered = query
      ? UNIT_LANGUAGES.filter((item) => item.label.toLowerCase().includes(query) || item.id.toLowerCase().includes(query))
      : UNIT_LANGUAGES
    if (!filtered.some((item) => item.id === config.lang)) {
      const current = UNIT_LANGUAGES.find((item) => item.id === config.lang)
      if (current) return [current, ...filtered]
    }
    return filtered
  }, [langQuery, config.lang])

  const zones = useMemo(() => {
    const all = listTimeZones()
    const query = zoneQuery.trim().toLowerCase()
    const filtered = query ? all.filter((zone) => zone.toLowerCase().includes(query)) : all.slice()
    if (!filtered.includes(config.timezone)) filtered.unshift(config.timezone)
    return filtered
  }, [zoneQuery, config.timezone])

  const origin = window.location.origin
  const share = made ? `${origin}${made.path}` : ""
  const code = !made
    ? ""
    : method === "iframe"
      ? activityIframe(origin, made.slug)
      : method === "email"
        ? activityEmail(made.config, share)
        : activityScript(origin, made.slug, embedPlace)
  const backgrounds = BACKGROUNDS
  const premium = BACKGROUNDS.find((item) => item.id === config.background)?.premium

  async function copy(value: string, label: string) {
    await navigator.clipboard.writeText(value)
    setCopied(label)
  }

  async function make() {
    setMaking(true)
    setMakeError("")
    const result = await makeCounter(config, editId ?? undefined)
    setMaking(false)
    if (!result.made) {
      setMakeError(result.error || "Could not save this timer. Try again.")
      return
    }
    setCopied("")
    setMade(result.made)
  }

  useEffect(() => {
    if (!made) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setMade(null)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [made])

  function chooseBackground(id: string) {
    setImageNotice(false)
    const preset = BACKGROUNDS.find((item) => item.id === id)
    setConfig((current) => {
      const next = { ...current, background: id, photo: null }
      const stillNeutral = current.digitColor === NEUTRAL.digitColor && current.nameColor === NEUTRAL.nameColor
      const stillLight = current.digitColor === "#fafafa"
      if (preset?.dark && stillNeutral) {
        next.digitColor = "#fafafa"
        next.nameColor = "#e4e4e7"
        next.lastColor = "#fde68a"
      } else if (!preset?.dark && stillLight) {
        next.digitColor = NEUTRAL.digitColor
        next.nameColor = NEUTRAL.nameColor
        next.lastColor = NEUTRAL.lastColor
      }
      return next
    })
  }

  async function uploadImage(file: File | undefined) {
    if (!file) return
    if (!lifetime) {
      setImageNotice(true)
      return
    }
    if (file.size > 4 * 1024 * 1024) {
      setImageError("Use an image under 4 MB.")
      return
    }
    const frame = document.querySelector("[data-widget-frame]")
    const rect = frame?.getBoundingClientRect()
    const body = new FormData()
    body.set("file", file)
    body.set("width", String(Math.max(1, Math.round(rect?.width || 640))))
    body.set("height", String(Math.max(1, Math.round(rect?.height || 180))))
    setUploading(true)
    setImageError("")
    setImageNotice(false)
    const response = await fetch("/api/background", { method: "POST", body })
    setUploading(false)
    const payload = (await response.json().catch(() => null)) as { photo?: WidgetConfig["photo"]; error?: string } | null
    if (!response.ok || !payload?.photo) {
      if (response.status === 401 || response.status === 402) setImageNotice(true)
      else setImageError(payload?.error || "Could not upload this image.")
      return
    }
    patch({ photo: payload.photo, background: "none" })
  }

  return (
    <div className="grid gap-6">
      <div className="grid lg:min-h-[calc(100svh-7.5rem)] lg:grid-cols-[minmax(17rem,24rem)_minmax(0,1fr)_minmax(17rem,24rem)]">
        <Card size="sm" className="order-2 min-h-[calc(100svh-7.5rem)] overflow-visible! rounded-none ring-0 lg:order-1 lg:border-r">
          <CardHeader>
            <CardTitle>Time and name</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2.5">
            {kind !== "clock" ? (
              <div className="grid gap-4 sm:grid-cols-2">
                <Field label={kind === "countdown" ? "Date" : "Start date"}>
                  <Input className={field} type="date" value={config.date} onChange={(event) => patch({ date: event.target.value })} />
                </Field>
                <Field label="Time">
                  <Input className={field} type="time" value={config.time} onChange={(event) => patch({ time: event.target.value })} />
                </Field>
              </div>
            ) : null}
            <Field label="Time zone">
              <span className="grid grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)] gap-2">
                <Input className={field} value={zoneQuery} placeholder="Filter" onChange={(event) => setZoneQuery(event.target.value)} />
                <select
                  className="h-8 w-full rounded-lg bg-muted px-2.5 text-sm"
                  value={config.timezone}
                  onChange={(event) => patch({ timezone: event.target.value })}
                >
                  {zoneGroups(zones).map((group) => (
                    <optgroup key={group.label} label={group.label}>
                      {group.zones.map((zone) => (
                        <option key={zone} value={zone}>
                          {zone}
                        </option>
                      ))}
                    </optgroup>
                  ))}
                </select>
              </span>
            </Field>
            {kind === "countdown" || kind === "countup" ? (
              <FixedMomentNote date={config.date} time={config.time} timeZone={config.timezone} kind={kind} />
            ) : null}
            {kind === "countdown" ? (
              <>
                <Choice
                  label="On finish"
                  value={config.finish}
                  current={config.finish}
                  onChange={(finish) => patch({ finish: finish as WidgetConfig["finish"] })}
                  options={[
                    { value: "stop", label: "Stay at zero" },
                    { value: "message", label: "Show a message" },
                    { value: "hide", label: "Hide the timer" },
                    { value: "countup", label: "Count up" },
                    { value: "repeat", label: "Repeat" },
                  ]}
                />
                <p className="text-xs leading-5 text-muted-foreground">{FINISH_HELP[config.finish]}</p>
                {config.finish === "message" ? (
                  <Field label="End message">
                    <Input className={field} value={config.endMessage} maxLength={160} onChange={(event) => patch({ endMessage: event.target.value })} />
                  </Field>
                ) : null}
                {config.finish === "repeat" ? (
                  <>
                    <Choice
                      label="Repeat every"
                      value={config.repeatEvery}
                      current={config.repeatEvery}
                      onChange={(repeatEvery) => patch({ repeatEvery: repeatEvery as WidgetConfig["repeatEvery"] })}
                      options={[
                        { value: "day", label: "Day" },
                        { value: "week", label: "Week" },
                        { value: "month", label: "Month" },
                        { value: "year", label: "Year" },
                      ]}
                    />
                    {config.repeatEvery === "week" ? (
                      <div className="grid gap-1.5">
                        <span className="text-sm font-medium">Weekdays</span>
                        <div className="flex flex-wrap gap-2">
                          {WEEKDAYS.map((day) => (
                            <label key={day.value} className="flex items-center gap-1.5 text-sm font-normal">
                              <Checkbox
                                checked={config.repeatDays.includes(day.value)}
                                onCheckedChange={(checked) => {
                                  const repeatDays = checked
                                    ? [...config.repeatDays, day.value].sort((a, b) => a - b)
                                    : config.repeatDays.filter((value) => value !== day.value)
                                  patch({ repeatDays })
                                }}
                              />
                              {day.label}
                            </label>
                          ))}
                        </div>
                      </div>
                    ) : null}
                    <p className="text-xs leading-5 text-muted-foreground">
                      Next reset: {formatWhen(nextCycle(config.date, config.time, config.timezone, config.repeatEvery, config.repeatDays, now), config.timezone)} ({config.timezone}). {repeatHelp(config.repeatEvery, config.repeatDays.length > 0)}
                    </p>
                  </>
                ) : null}
              </>
            ) : null}
            {kind === "clock" ? (
              <>
                <Choice
                  label="Hours"
                  value={config.hour12 ? "12" : "24"}
                  current={config.hour12 ? "12" : "24"}
                  onChange={(value) => patch({ hour12: value === "12" })}
                  options={[
                    { value: "12", label: "12-hour" },
                    { value: "24", label: "24-hour" },
                  ]}
                />
                <label className="flex items-center gap-2 text-sm">
                  <Switch checked={config.showDate} onCheckedChange={(checked) => patch({ showDate: checked })} />
                  Show the date
                </label>
              </>
            ) : null}
            {kind === "ticker" ? (
              <div className="grid gap-4 sm:grid-cols-3">
                <Field label="Value">
                  <Input className={field} type="number" value={config.tickerValue} onChange={(event) => patch({ tickerValue: Number(event.target.value) })} />
                </Field>
                <Field label="Step delay (ms)">
                  <Input className={field} type="number" min={50} value={config.tickerStep} onChange={(event) => patch({ tickerStep: Number(event.target.value) || 1000 })} />
                </Field>
                <Field label="Decimals">
                  <Input className={field} type="number" min={0} max={6} value={config.tickerDecimals} onChange={(event) => patch({ tickerDecimals: Number(event.target.value) || 0 })} />
                </Field>
                <Field label="Thousand separator">
                  <Input className={field} value={config.thousand} maxLength={2} onChange={(event) => patch({ thousand: event.target.value })} />
                </Field>
                <Field label="Decimal separator">
                  <Input className={field} value={config.decimal} maxLength={2} onChange={(event) => patch({ decimal: event.target.value })} />
                </Field>
                <Field label="Unit name">
                  <Input className={field} value={config.tickerUnit} onChange={(event) => patch({ tickerUnit: event.target.value })} />
                </Field>
              </div>
            ) : null}
            <Field label="Name">
              <Input className={field} value={config.name} onChange={(event) => patch({ name: event.target.value })} />
            </Field>
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={config.showName} onCheckedChange={(checked) => patch({ showName: checked })} />
              Show name
            </label>
            <details className="grid gap-2.5 rounded-lg border px-3 py-2">
              <summary className="cursor-pointer text-sm font-medium">More settings</summary>
              <div className="grid gap-2.5 pt-2">
            <Field label="Font">
              <select className="h-8 w-full rounded-lg bg-muted px-2.5 text-sm" value={config.font} onChange={(event) => patch({ font: event.target.value as WidgetConfig["font"] })}>
                <option value="system">System</option>
                <option value="serif">Serif</option>
                <option value="mono">Mono</option>
                <option value="rounded">Rounded</option>
              </select>
            </Field>
            <Field label="Click-through link">
              <Input className={field} type="url" placeholder="https://" value={config.href} onChange={(event) => patch({ href: event.target.value })} />
            </Field>
            {config.href ? (
              <p className="text-xs leading-5 text-muted-foreground">
                {safeHttpUrl(config.href) ? `The timer and button open ${safeHttpUrl(config.href)} in a new tab.` : "Use a full http or https link."}
              </p>
            ) : null}
            <Field label="Button text">
              <Input className={field} placeholder="Buy now" value={config.button} onChange={(event) => patch({ button: event.target.value })} />
            </Field>
            <div className="flex flex-wrap gap-1.5">
              {["Shop Now", "Register Now", "Get Started", "Learn More"].map((label) => (
                <button key={label} type="button" className="rounded-md bg-muted px-2 py-1 text-xs" onClick={() => patch({ button: label })}>
                  {label}
                </button>
              ))}
            </div>
            {config.button ? (
              <>
                <Choice
                  label="Button place"
                  value={config.buttonPlace}
                  current={config.buttonPlace}
                  onChange={(buttonPlace) => patch({ buttonPlace: buttonPlace as WidgetConfig["buttonPlace"] })}
                  options={[
                    { value: "below", label: "Below" },
                    { value: "above", label: "Above" },
                    { value: "beside", label: "Beside" },
                  ]}
                />
                <div className="grid gap-3 sm:grid-cols-2">
                  <ColorField label="Button color" value={config.buttonColor || config.lastColor} onChange={(buttonColor) => patch({ buttonColor })} />
                  <ColorField
                    label="Button text"
                    value={config.buttonTextColor || "#ffffff"}
                    onChange={(buttonTextColor) => patch({ buttonTextColor })}
                  />
                </div>
                <p className="text-xs leading-5 text-muted-foreground">Button corners follow the corner radius. On a narrow column, a beside button wraps under the timer.</p>
              </>
            ) : null}
            {kind === "countdown" || kind === "countup" ? (
              <>
                <div className="grid gap-1.5">
                  <span className="text-sm font-medium">Units</span>
                  <div className="flex flex-wrap gap-x-3 gap-y-1">
                    {UNIT_KEYS.map((key) => (
                      <label key={key} className="flex items-center gap-1.5 text-sm font-normal capitalize">
                        <Checkbox
                          checked={config.units[key]}
                          onCheckedChange={(checked) => patch({ units: { ...config.units, [key]: Boolean(checked) } })}
                        />
                        {key}
                      </label>
                    ))}
                  </div>
                </div>
                <Field label="Language">
                  <Input className={field} value={langQuery} placeholder="Filter languages" onChange={(event) => setLangQuery(event.target.value)} />
                  <select
                    className="h-8 w-full rounded-lg bg-muted px-2.5 text-sm"
                    value={config.lang}
                    onChange={(event) => {
                      const lang = event.target.value
                      patch({ lang, labels: defaultLabels(lang) })
                    }}
                  >
                    {languages.map((lang) => (
                      <option key={lang.id} value={lang.id}>
                        {lang.label}
                      </option>
                    ))}
                  </select>
                </Field>
                <button
                  type="button"
                  className="w-fit text-sm text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
                  aria-expanded={editLabels}
                  onClick={() => setEditLabels((open) => !open)}
                >
                  {editLabels ? "Hide label names" : "Edit label names"}
                </button>
                {editLabels ? (
                  <div className="grid gap-3 sm:grid-cols-2">
                    {UNIT_KEYS.map((key) => (
                      <Field key={key} label={`${key} label`}>
                        <Input
                          className={field}
                          value={config.labels[key]}
                          onChange={(event) => patch({ labels: { ...config.labels, [key]: event.target.value } })}
                        />
                      </Field>
                    ))}
                  </div>
                ) : null}
              </>
            ) : null}
            <div className="grid gap-3 sm:grid-cols-3">
              <SizeField label="Width" amount={config.width} unit={config.widthUnit} onAmount={(width) => patch({ width })} onUnit={(widthUnit) => patch({ widthUnit })} />
              <SizeField label="Height" amount={config.height} unit={config.heightUnit} onAmount={(height) => patch({ height })} onUnit={(heightUnit) => patch({ heightUnit })} />
              <SizeField label="Padding" amount={config.pad} unit={config.padUnit} onAmount={(pad) => patch({ pad })} onUnit={(padUnit) => patch({ padUnit })} />
            </div>
              </div>
            </details>
          </CardContent>
        </Card>

        <div className="order-1 lg:order-2">
          <div className="flex flex-col lg:sticky lg:top-[4.5rem]">
            <div className="flex flex-wrap items-center justify-center gap-1 px-6 pt-4">
              {PREVIEW_FRAMES.map((frame) => (
                <button
                  key={frame.id}
                  type="button"
                  aria-label={`${frame.label}, ${frame.width} pixels`}
                  aria-pressed={previewDevice === frame.id}
                  title={`${frame.label} · ${frame.width} px`}
                  onClick={() => setPreviewDevice(frame.id)}
                  className={previewDevice === frame.id ? "flex size-8 items-center justify-center rounded-md bg-foreground text-background" : "flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"}
                >
                  <DeviceMark id={frame.id} />
                </button>
              ))}
              <button
                type="button"
                aria-label="Custom preview width"
                aria-pressed={previewDevice === "custom"}
                title="Custom width"
                onClick={() => setPreviewDevice("custom")}
                className={previewDevice === "custom" ? "flex size-8 items-center justify-center rounded-md bg-foreground text-background" : "flex size-8 items-center justify-center rounded-md text-muted-foreground hover:bg-muted hover:text-foreground"}
              >
                <DeviceMark id="custom" />
              </button>
              {previewDevice === "custom" ? (
                <Input
                  className={`${field} h-7 w-20`}
                  type="number"
                  min={280}
                  max={1600}
                  aria-label="Preview width in pixels"
                  value={previewCustom}
                  onChange={(event) => setPreviewCustom(Number(event.target.value) || 280)}
                />
              ) : (
                <span className="pl-1 text-[11px] tabular-nums text-muted-foreground">{previewFrameWidth(previewDevice, previewCustom)}</span>
              )}
            </div>
            {kind === "countdown" ? (
              <label className="flex items-center gap-2 px-6 pt-2 text-xs text-muted-foreground">
                <input type="checkbox" checked={previewEnd} onChange={(event) => setPreviewEnd(event.target.checked)} />
                Preview the end
              </label>
            ) : null}
            <div className="mx-auto w-full overflow-x-hidden" style={{ maxWidth: previewFrameWidth(previewDevice, previewCustom) }}>
              <WidgetView
                preview
                freeNote={!lifetime}
                attribution={!lifetime}
                config={config}
                now={previewEnd && kind === "countdown" ? zonedToUtc(config.date, config.time, config.timezone) + 1000 : now}
              />
            </div>
            <div className="flex flex-col items-center gap-3 px-6 pt-2 pb-6">
            <Button type="button" className="h-14 min-w-72 px-10 text-lg font-semibold tracking-wide" disabled={making} onClick={make}>
              {making ? (editId ? "Saving..." : "Making...") : editId ? SAVE[kind] : MAKE[kind]}
            </Button>
            <p className="max-w-sm text-center text-sm text-muted-foreground">
              This preview matches the settings. The button saves the timer. Copy the script or iframe after it is saved. Nothing is stored before that. This browser keeps the draft if you refresh.
            </p>
            <button
              type="button"
              className="text-sm text-muted-foreground underline-offset-4 hover:underline"
              onClick={() => {
                setConfig(createConfig(kind))
                setMade(null)
                setMakeError("")
                try {
                  sessionStorage.removeItem(`cw-draft:${kind}:${editId ?? "new"}`)
                } catch {
                  // Reset still replaces the form when storage is blocked.
                }
              }}
            >
              Reset
            </button>
            <PlatformMarks blank items={builderPlatforms.map((id) => ({ id, title: helpGuide(id)?.title ?? id }))} />
            </div>
          </div>
        </div>

        <Card size="sm" className="order-3 min-h-[calc(100svh-7.5rem)] overflow-visible! rounded-none ring-0 lg:border-l">
          <CardHeader>
            <CardTitle>{kind === "countdown" || kind === "countup" ? "Appearance" : "Background"}</CardTitle>
          </CardHeader>
          <CardContent className="grid gap-2.5">
            {kind === "countdown" || kind === "countup" ? (
              <>
                <div className="grid gap-1.5">
                  <span className="text-sm font-medium">Style</span>
                  <div className="grid grid-cols-2 gap-1.5">
                    {themesFor(kind).map((theme) => (
                      <button
                        key={theme.id}
                        type="button"
                        onClick={() => patch(stylePreset(theme.patch))}
                        className={activeThemeId(config) === theme.id ? "rounded-lg p-1.5 text-center ring-2 ring-foreground" : "rounded-lg p-1.5 text-center ring-1 ring-border"}
                      >
                        <SceneMark patch={theme.patch} />
                        <span className="mt-1 block text-center text-xs">{theme.label}</span>
                      </button>
                    ))}
                  </div>
                  <p className="text-xs leading-5 text-muted-foreground">
                    {kind === "countdown"
                      ? "Pick one style. It sets the type, layout, digit colors, ending, and button. The background, date, time, and time zone stay."
                      : "Pick one style. It sets the type, layout, digit colors, and button. The background, date, time, and time zone stay."}
                  </p>
                  <button type="button" onClick={restoreAppearance} className="w-fit text-xs text-muted-foreground underline underline-offset-2">
                    Restore default appearance
                  </button>
                </div>
                {kind === "countdown" ? (
                  <div className="grid gap-2">
                    <span className="text-sm font-medium">Saved on this browser</span>
                    <p className="text-xs leading-5 text-muted-foreground">A saved setup keeps the current colors, layout, units, and ending. It does not change the date, time, time zone, name, or link.</p>
                    <div className="flex flex-wrap gap-1.5">
                      {savedLooks.map((look) => (
                        <span key={look.id} className="inline-flex items-center gap-1 rounded-md border border-border px-2 py-1 text-xs">
                          <button type="button" onClick={() => patch(look.patch)}>
                            {look.name}
                          </button>
                          <button type="button" aria-label={`Delete ${look.name}`} onClick={() => rememberLooks(savedLooks.filter((item) => item.id !== look.id))}>
                            ×
                          </button>
                        </span>
                      ))}
                    </div>
                    <span className="flex gap-2">
                      <Input className={field} value={lookName} maxLength={40} placeholder="Name this look" onChange={(event) => setLookName(event.target.value)} />
                      <button type="button" className="rounded-md bg-muted px-2 text-xs" onClick={saveLook}>
                        Save look
                      </button>
                    </span>
                  </div>
                ) : null}
                <Choice
                  label="Layout"
                  value={config.layout}
                  current={config.layout}
                  onChange={(layout) => patch({ layout: layout as WidgetConfig["layout"] })}
                  options={[
                    { value: "row", label: "Horizontal" },
                    { value: "col", label: "Vertical" },
                  ]}
                />
              </>
            ) : null}
            <div className="grid grid-cols-2 gap-1.5">
              {backgrounds.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => chooseBackground(item.id)}
                  className={config.background === item.id ? "rounded-lg p-1.5 text-left ring-2 ring-foreground" : "rounded-lg p-1.5 text-left ring-1 ring-border"}
                >
                  <span
                    className="block h-8 rounded-md border"
                    style={{
                      backgroundColor: item.id === "none" ? config.backgroundColor : undefined,
                      backgroundImage: item.image,
                    }}
                  />
                  <span className="mt-1 block text-xs">{item.label}</span>
                </button>
              ))}
            </div>
            {lifetime ? (
              <label className="flex h-9 cursor-pointer items-center justify-center rounded-lg border border-dashed text-sm">
                {uploading ? "Uploading…" : config.photo ? "Replace image" : "Upload image"}
                <input
                  type="file"
                  accept="image/jpeg,image/png,image/webp,image/gif"
                  className="sr-only"
                  disabled={uploading}
                  onChange={(event) => {
                    const file = event.target.files?.[0]
                    event.target.value = ""
                    void uploadImage(file)
                  }}
                />
              </label>
            ) : (
              <button
                type="button"
                onClick={() => setImageNotice(true)}
                className="flex h-9 items-center justify-center rounded-lg border border-dashed text-sm"
              >
                Upload image
              </button>
            )}
            {config.photo ? (
              <button type="button" className="w-fit text-sm text-muted-foreground underline-offset-4 hover:underline" onClick={() => patch({ photo: null })}>
                Remove image
              </button>
            ) : null}
            {imageError ? <p className="text-sm text-destructive">{imageError}</p> : null}
            <label className="flex items-center gap-2 text-sm">
              <Switch checked={config.transparent} onCheckedChange={(checked) => patch({ transparent: checked })} />
              Transparent background color
            </label>
            <Choice
              label="Corners"
              value={String(config.radius)}
              current={String(config.radius)}
              onChange={(radius) => patch({ radius: Number(radius) })}
              options={[
                { value: "0", label: "Square" },
                { value: "8", label: "Small" },
                { value: "16", label: "Medium" },
                { value: "32", label: "Large" },
              ]}
            />
            <div className="grid grid-cols-2 gap-2">
              <ColorField label="Background color" value={config.backgroundColor} onChange={(backgroundColor) => patch({ backgroundColor })} />
              {kind === "clock" ? (
                <>
                  <ColorField label="Time color" value={config.digitColor} onChange={(digitColor) => patch({ digitColor })} />
                  <ColorField label="Date color" value={config.nameColor} onChange={(nameColor) => patch({ nameColor })} />
                </>
              ) : kind === "ticker" ? (
                <>
                  <ColorField label="Value color" value={config.digitColor} onChange={(digitColor) => patch({ digitColor })} />
                  <ColorField label="Fraction color" value={config.fractionColor} onChange={(fractionColor) => patch({ fractionColor })} />
                  <ColorField label="Unit color" value={config.tickerUnitColor} onChange={(tickerUnitColor) => patch({ tickerUnitColor })} />
                </>
              ) : (
                <>
                  <ColorField label="Name color" value={config.nameColor} onChange={(nameColor) => patch({ nameColor })} />
                  <ColorField label="Digit color" value={config.digitColor} onChange={(digitColor) => patch({ digitColor })} />
                  {config.skin === "classic" ? (
                    <ColorField label="Last unit color" value={config.lastColor} onChange={(lastColor) => patch({ lastColor })} />
                  ) : null}
                </>
              )}
              <ColorField label="Border color" value={config.borderColor} onChange={(borderColor) => patch({ borderColor })} />
              <Field label="Border width">
                <Input className={field} type="number" min={0} max={40} value={config.borderWidth} onChange={(event) => patch({ borderWidth: Number(event.target.value) || 0 })} />
              </Field>
            </div>
          </CardContent>
        </Card>
      </div>

      {imageNotice ? (
        <div className="px-6">
          <Card>
            <CardContent className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                A custom background image is included with Lifetime. Upgrade to upload one.
              </p>
              <Button variant="outline" className="rounded-full" render={<Link href="/pricing" />}>
                View pricing
              </Button>
            </CardContent>
          </Card>
        </div>
      ) : null}

      {premium && !lifetime ? (
        <div className="px-6">
        <Card>
          <CardContent className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-muted-foreground">
              This background is included with Lifetime. The countdownwidget.org link stays on the embed until that purchase.
            </p>
            <div className="flex gap-2">
              <Button type="button" variant="secondary" className="rounded-full" onClick={() => chooseBackground("none")}>
                Reset style
              </Button>
              <Button variant="outline" className="rounded-full" render={<Link href="/pricing" />}>
                View pricing
              </Button>
            </div>
          </CardContent>
        </Card>
        </div>
      ) : null}

      {made ? (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="share-title"
        >
          <Card className="w-full max-w-xl">
            <CardHeader>
              <CardTitle id="share-title">Share and embed</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4">
              <Field label="Share link">
                <Input readOnly value={share} />
              </Field>
              <Tabs value={method} onValueChange={(value) => setMethod(String(value))}>
                <TabsList>
                  <TabsTrigger value="script">Script</TabsTrigger>
                  <TabsTrigger value="iframe">iframe</TabsTrigger>
                  <TabsTrigger value="email">Email</TabsTrigger>
                </TabsList>
                {method === "email" ? (
                  <p className="pt-3 text-xs leading-5 text-muted-foreground">
                    This is not the web embed. Mail apps do not run the live countdown, and this message does not include an animated image. It shows the fixed time and a link to the live timer.
                  </p>
                ) : null}
                {method === "script" ? (
                  <div className="grid gap-2 pt-3">
                    <div className="flex flex-wrap gap-1.5">
                      {EMBED_PLACES.map((place) => (
                        <button
                          key={place.id}
                          type="button"
                          onClick={() => setEmbedPlace(place.id)}
                          className={embedPlace === place.id ? "rounded-md bg-foreground px-2 py-1 text-xs text-background" : "rounded-md bg-muted px-2 py-1 text-xs"}
                        >
                          {place.label}
                        </button>
                      ))}
                    </div>
                    <p className="text-xs leading-5 text-muted-foreground">{EMBED_PLACES.find((place) => place.id === embedPlace)?.note}</p>
                  </div>
                ) : null}
                <TabsContent value={method} className="pt-3">
                  <Textarea readOnly value={code} className="min-h-28 font-mono text-xs" />
                </TabsContent>
              </Tabs>
              <p className="text-sm text-muted-foreground">
                Saving is already done. Choose Script, iframe, or Email, then copy. The code matches the preview you saved. The script only stores this timer&apos;s code, so a later save updates sites that already have it. iframe and email stay in the page flow. Top, bottom, and floating bars are only in the script, and each has a close button.
              </p>
              <div className="flex flex-wrap gap-2">
                <Button type="button" onClick={() => copy(code, "code")}>
                  {copied === "code" ? "Copied" : "Copy code"}
                </Button>
                <Button type="button" variant="secondary" onClick={() => copy(share, "link")}>
                  {copied === "link" ? "Copied" : "Copy link"}
                </Button>
                <Button type="button" variant="ghost" onClick={() => setMade(null)}>
                  Close
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </div>
  )
}

function SizeField({
  label,
  amount,
  unit,
  onAmount,
  onUnit,
}: {
  label: string
  amount: number
  unit: "px" | "%"
  onAmount: (value: number) => void
  onUnit: (unit: "px" | "%") => void
}) {
  return (
    <div className="grid gap-1.5">
      <span className="text-sm font-medium">{label}</span>
      <Input className={field} type="number" min={0} value={amount} onChange={(event) => onAmount(Number(event.target.value) || 0)} />
      <RadioGroup value={unit} onValueChange={(value) => onUnit(value === "%" ? "%" : "px")} className="flex gap-3">
        <label className="flex items-center gap-1.5 text-xs font-normal">
          <RadioGroupItem value="px" /> px
        </label>
        <label className="flex items-center gap-1.5 text-xs font-normal">
          <RadioGroupItem value="%" /> %
        </label>
      </RadioGroup>
    </div>
  )
}

function FixedMomentNote({
  date,
  time,
  timeZone,
  kind,
}: {
  date: string
  time: string
  timeZone: string
  kind: "countdown" | "countup"
}) {
  const moment = fixedMoment(date, time, timeZone)
  const reach = kind === "countdown" ? "reach zero" : "share the same elapsed time"
  return (
    <p className="text-xs leading-5 text-muted-foreground">
      {moment.label} is one fixed moment. Visitors in every country {reach} together. The time zone above is the one you chose, not the visitor&apos;s device zone.
      {moment.adjustment === "gap" ? " That clock time is skipped when daylight saving starts, so the timer uses the next valid time." : null}
      {moment.adjustment === "overlap" ? " That clock time happens twice when daylight saving ends, so the timer uses the earlier one." : null}
    </p>
  )
}

const EMBED_PLACES: { id: EmbedPlace; label: string; note: string }[] = [
  { id: "inline", label: "In the page", note: "Paste the script where the timer should appear in the content. It stays in that spot." },
  { id: "section", label: "Full width", note: "Paste the script as its own block. It stretches to the container width and stays in the page flow." },
  { id: "top", label: "Top bar", note: "Paste the script once, near the end of the page. It pins to the top and can cover a top menu. The visitor can close it until this tab closes." },
  { id: "bottom", label: "Bottom bar", note: "Paste the script once, near the end of the page. It pins to the bottom and can cover a button there. The visitor can close it until this tab closes." },
  { id: "float", label: "Corner card", note: "Paste the script once, near the end of the page. It sits at the bottom-right, inside the screen, and can cover a corner button. The visitor can close it until this tab closes." },
]

const WEEKDAYS = [
  { value: 0, label: "Sun" },
  { value: 1, label: "Mon" },
  { value: 2, label: "Tue" },
  { value: 3, label: "Wed" },
  { value: 4, label: "Thu" },
  { value: 5, label: "Fri" },
  { value: 6, label: "Sat" },
]

function repeatHelp(every: WidgetConfig["repeatEvery"], selectedDays: boolean) {
  if (every === "week" && selectedDays) return "It restarts on the selected weekdays. A missed day waits for the next selected day. There is no pause between cycles."
  if (every === "week") return "It restarts every 7 days from the start date. Leave weekdays empty to use that date. There is no pause between cycles."
  if (every === "month") return "It restarts on this day each month. A shorter month uses its last day. There is no pause between cycles."
  if (every === "year") return "It restarts on this date each year. February 29 uses February 28 when that year has no 29th."
  return "It restarts every day at this clock time in the time zone you selected, including when daylight saving changes the day length."
}

const PREVIEW_FRAMES = [
  { id: "desktop", label: "Desktop", width: 1120 },
  { id: "tablet", label: "Tablet", width: 768 },
  { id: "mobile", label: "Mobile", width: 390 },
] as const

function DeviceMark({ id }: { id: (typeof PREVIEW_FRAMES)[number]["id"] | "custom" }) {
  const stroke = { fill: "none", stroke: "currentColor", strokeWidth: 1.6, strokeLinecap: "round" as const, strokeLinejoin: "round" as const }
  if (id === "desktop") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
        <rect x="3" y="4" width="18" height="12" rx="1.5" {...stroke} />
        <path d="M8 20h8M12 16v4" {...stroke} />
      </svg>
    )
  }
  if (id === "tablet") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
        <rect x="5" y="3" width="14" height="18" rx="1.5" {...stroke} />
        <path d="M11 18.5h2" {...stroke} />
      </svg>
    )
  }
  if (id === "mobile") {
    return (
      <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
        <rect x="8" y="2.5" width="8" height="19" rx="1.5" {...stroke} />
        <path d="M11 18.5h2" {...stroke} />
      </svg>
    )
  }
  return (
    <svg viewBox="0 0 24 24" className="size-4" aria-hidden="true">
      <path d="M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5" {...stroke} />
    </svg>
  )
}

function previewFrameWidth(device: (typeof PREVIEW_FRAMES)[number]["id"] | "custom", custom: number) {
  if (device === "custom") return Math.min(1600, Math.max(280, Math.round(custom) || 280))
  return PREVIEW_FRAMES.find((frame) => frame.id === device)?.width ?? 1120
}

const FINISH_HELP: Record<WidgetConfig["finish"], string> = {
  stop: "After the target time, the digits stay at zero. Refreshing the page keeps them there.",
  message: "After the target time, the digits are replaced by this message. Refreshing the page shows the same message.",
  hide: "After the target time, the timer is removed on the page and in the embed. Refreshing the page keeps it hidden.",
  countup: "After the target time, the timer counts up from that moment.",
  repeat: "When it reaches zero, it starts again on the next repeat.",
}

function ColorField({ label, value, onChange }: { label: string; value: string; onChange: (value: string) => void }) {
  const valid = /^#[0-9a-fA-F]{6}$/.test(value)
  return (
    <Field label={label}>
      <span className="flex items-center gap-2">
        <input type="color" aria-label={label} value={valid ? value : "#000000"} onChange={(event) => onChange(event.target.value)} className="size-8 rounded-md border bg-muted" />
        <Input className={field} value={value} onChange={(event) => onChange(event.target.value)} aria-invalid={!valid} />
      </span>
      {valid ? null : <span className="text-xs text-destructive">Use a 6-digit color such as #171717.</span>}
    </Field>
  )
}
