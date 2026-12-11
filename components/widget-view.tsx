import { Fragment, type CSSProperties, type ReactNode } from "react"
import Link from "next/link"
import { formatClock } from "@/lib/time"
import { photoSources } from "@/lib/background-photo"
import { readableInk } from "@/lib/timer-templates"
import {
  BACKGROUNDS,
  countdownEnded,
  safeHttpUrl,
  splitUnits,
  tickerNumber,
  unitLabel,
  type WidgetConfig,
} from "@/lib/widget"

const FONTS: Record<WidgetConfig["font"], string> = {
  system: "var(--font-sans), ui-sans-serif, system-ui, sans-serif",
  serif: "Georgia, 'Times New Roman', serif",
  mono: "var(--font-geist-mono), ui-monospace, monospace",
  rounded: "ui-rounded, 'Segoe UI', sans-serif",
}

function buttonInk(hexColor: string): string {
  const value = Number.parseInt(hexColor.slice(1), 16)
  if (!Number.isFinite(value)) return "#ffffff"
  const red = (value >> 16) & 255
  const green = (value >> 8) & 255
  const blue = value & 255
  return (red * 299 + green * 587 + blue * 114) / 1000 > 160 ? "#171717" : "#ffffff"
}

function tone(channel: number, toward: number, amount: number) {
  return Math.round(channel + (toward - channel) * amount)
}

function blockFill(backgroundColor: string) {
  const value = Number.parseInt(backgroundColor.slice(1), 16)
  if (!Number.isFinite(value) || backgroundColor.length < 7) return "#f4f4f5"
  const red = (value >> 16) & 255
  const green = (value >> 8) & 255
  const blue = value & 255
  const light = (red * 299 + green * 587 + blue * 114) / 1000 > 160
  const toward = light ? 0 : 255
  const amount = light ? 0.08 : 0.22
  return `#${[tone(red, toward, amount), tone(green, toward, amount), tone(blue, toward, amount)].map((channel) => channel.toString(16).padStart(2, "0")).join("")}`
}

function widgetLabel(config: WidgetConfig) {
  const kind =
    config.kind === "countup" ? "Count up" : config.kind === "clock" ? "Clock" : config.kind === "ticker" ? "Ticker" : "Countdown"
  return config.showName && config.name ? `${config.name}. ${kind}` : kind
}

function pad(value: number): string {
  return String(value).padStart(2, "0")
}

const unitLabelSize = "clamp(0.5rem, 0.26em, 1.25rem)"

function BoxLabel({ beside, label }: { beside: boolean; label: string }) {
  return (
    <div
      className={beside ? "min-w-0 shrink overflow-hidden whitespace-nowrap tracking-wide uppercase opacity-70" : "mt-[0.15em] max-w-full truncate text-center tracking-wide uppercase opacity-70"}
      style={{ fontSize: beside ? "clamp(0.55rem, 0.42em, 1.35rem)" : unitLabelSize, lineHeight: 1 }}
    >
      {label}
    </div>
  )
}

function trackEm(text: string): number {
  let em = 0
  for (const char of text.trim().toUpperCase()) {
    const code = char.codePointAt(0) ?? 0
    if (code <= 32) em += 0.4
    else if (code > 0xff) em += 1.1
    else em += 0.78
  }
  return Math.max(em, 1)
}

function unitFontSize(count: number, stacked: boolean, beside = false, labelEm = 0, digits = 2): string {
  const n = Math.max(count, 1)
  if (beside) {
    const across = stacked ? 1 : n
    const label = Math.max(labelEm, 3) * 0.42
    const box = 0.7 + Math.max(digits, 2) * 0.65 + 0.3 + label
    const gaps = stacked ? 0 : Math.max(across - 1, 0) * 0.35
    const em = across * box + gaps
    const cap = stacked ? "6rem" : "4.5rem"
    return `clamp(0.7rem, ${(92 / em).toFixed(2)}cqw, ${cap})`
  }
  if (stacked) return "clamp(1.15rem, 32cqw, 8rem)"
  const em = n * 1.45 + Math.max(n - 1, 0) * 0.35
  return `clamp(0.85rem, ${(96 / em).toFixed(2)}cqw, 8rem)`
}

function nameFontSize(name: string): string {
  let em = 0
  for (const char of name.trim()) {
    const code = char.codePointAt(0) ?? 0
    em += code > 0xff ? 1.05 : 0.58
  }
  const cqw = Math.min(6, 90 / Math.max(em, 1))
  return `clamp(0.75rem, ${cqw.toFixed(2)}cqw, 2rem)`
}

function fitLineSize(text: string): string {
  let em = 0
  for (const char of text.trim()) {
    const code = char.codePointAt(0) ?? 0
    if (code <= 32) em += 0.33
    else if (code > 0xff) em += 1.12
    else em += 0.62
  }
  const cqw = 92 / Math.max(em, 1)
  return `clamp(0.5rem, ${cqw.toFixed(2)}cqw, 3.25rem)`
}

function clockLineSize(text: string): string {
  let em = 0
  for (const char of text.trim()) {
    const code = char.codePointAt(0) ?? 0
    if (code <= 32 || code === 58) em += 0.38
    else if (code > 0xff) em += 1.05
    else em += 0.62
  }
  const cqw = 92 / Math.max(em, 1)
  return `${cqw.toFixed(2)}cqw`
}

export function WidgetView({
  config,
  now,
  preview = false,
  freeNote = false,
  attribution = true,
  attributionHref,
  onButtonClick,
}: {
  config: WidgetConfig
  now: number
  preview?: boolean
  freeNote?: boolean
  attribution?: boolean
  attributionHref?: string
  onButtonClick?: () => void
}) {
  const boxed =
    config.skin !== "classic" &&
    config.skin !== "horizontal" &&
    config.skin !== "text" &&
    config.skin !== "banner" &&
    (config.kind === "countdown" || config.kind === "countup")
  const preset = BACKGROUNDS.find((item) => item.id === config.background)
  const photo = photoSources(config.photo)
  const href = safeHttpUrl(config.href)
  if (config.kind === "countdown" && config.finish === "hide" && countdownEnded(config, now)) {
    if (!preview) return null
    return <p className="px-6 py-8 text-center text-sm text-muted-foreground">The timer is hidden after it ends.</p>
  }
  const figure = "font-semibold tabular-nums leading-none"
  const figureSize = "clamp(0.875rem, 14cqw, 6rem)"
  const number = "text-[1em] font-semibold tabular-nums leading-none"
  const nameClass = "mb-1 w-full min-w-0 max-w-full truncate text-center leading-tight"
  const nameSize = nameFontSize(config.name)
  const frame: CSSProperties = {
    width: `${config.width}${config.widthUnit}`,
    maxWidth: "100%",
    padding: `${config.pad}${config.padUnit}`,
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    borderRadius: config.radius,
    overflow: "hidden",
    border: config.borderWidth ? `${config.borderWidth}px solid ${config.borderColor}` : "0",
    position: "relative",
    backgroundColor: config.transparent ? "transparent" : config.backgroundColor,
    backgroundImage: photo ? undefined : preset?.image,
    backgroundSize: "cover",
    fontFamily: FONTS[config.font],
    boxSizing: "border-box",
    containerType: "inline-size",
    minWidth: 0,
  }

  let body: ReactNode
  if (config.kind === "countdown" && config.finish === "message" && countdownEnded(config, now)) {
    body = (
      <div className="w-full min-w-0 text-center">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor, fontSize: nameSize }}>
            {config.name}
          </div>
        ) : null}
        <p className="w-full min-w-0 leading-snug wrap-break-word" style={{ color: config.digitColor, fontSize: "clamp(1rem, 4.5cqw, 1.75rem)" }}>
          {config.endMessage || "This countdown has ended."}
        </p>
      </div>
    )
  } else if (config.kind === "clock") {
    const clock = formatClock(now, config.timezone, config.hour12)
    const timeSize = `clamp(1rem, ${clockLineSize(clock.time)}, 40rem)`
    body = (
      <div className="w-full min-w-0 text-center">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor, fontSize: nameSize }}>
            {config.name}
          </div>
        ) : null}
        <div className="w-full min-w-0" style={{ fontSize: timeSize }}>
          <div className={`${figure} overflow-hidden whitespace-nowrap`} style={{ color: config.digitColor, fontSize: "1em" }}>
            {clock.time}
          </div>
          {config.showDate ? (
            <div className="mt-[0.18em] truncate text-center" style={{ color: config.nameColor, fontSize: "0.28em" }}>
              {clock.date}
            </div>
          ) : null}
        </div>
      </div>
    )
  } else if (config.kind === "ticker") {
    const ticker = tickerNumber(config, now)
    body = (
      <div className="w-full min-w-0 text-center">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor, fontSize: nameSize }}>
            {config.name}
          </div>
        ) : null}
        <div className={figure} style={{ fontSize: figureSize }}>
          <span style={{ color: config.digitColor }}>{ticker.whole}</span>
          <span style={{ color: config.fractionColor }}>{ticker.fraction}</span>
        </div>
        {config.tickerUnit ? (
          <div className="mt-2 text-xs tracking-wide uppercase" style={{ color: config.tickerUnitColor }}>
            {config.tickerUnit}
          </div>
        ) : null}
      </div>
    )
  } else if (boxed) {
    const parts = splitUnits(config, now)
    const circle = config.skin === "circles"
    const ring = config.skin === "rings"
    const round = circle || ring
    const above = config.skin === "tabs"
    const beside = config.skin === "outline"
    const stacked = config.layout === "col"
    const fitLabelEm = beside
      ? Math.max(
          ...parts.map((part) => {
            const shown = unitLabel(config, part.key, part.value)
            const plural = unitLabel(config, part.key, 5)
            return trackEm(shown.length >= plural.length ? shown : plural)
          }),
        )
      : 0
    const fitDigits = beside ? Math.max(2, ...parts.map((part) => pad(part.value).length)) : 2
    const boxRadius = round ? 9999 : Math.max(6, Math.round(config.radius * 0.55))
    const imaged = Boolean(photo || preset?.image)
    const ink = config.digitColor
    const fill = imaged ? (readableInk(ink, "#ffffff") ? "rgba(255,255,255,0.78)" : "rgba(15,23,42,0.72)") : blockFill(config.transparent ? "#f4f4f5" : config.backgroundColor)
    body = (
      <div className="w-full min-w-0">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor, fontSize: nameSize }}>
            {config.name}
          </div>
        ) : null}
        <div
          className={stacked ? "flex w-full flex-col items-stretch gap-[0.35em]" : "flex w-full min-w-0 flex-nowrap items-stretch gap-[0.35em]"}
          style={{ fontSize: unitFontSize(parts.length, stacked, beside, fitLabelEm, fitDigits) }}
        >
          {parts.map((part, index) => (
            <div
              key={part.key}
              className={
                beside
                  ? "flex min-w-0 flex-nowrap items-baseline justify-center gap-x-[0.3em] px-[0.35em] py-[0.4em]"
                  : "flex min-w-0 flex-col items-center justify-center px-[0.12em] py-[0.3em]"
              }
              style={{
                flex: stacked ? "0 0 auto" : "1 1 0%",
                width: stacked ? "100%" : undefined,
                aspectRatio: round ? "1" : undefined,
                backgroundColor: ring ? "transparent" : fill,
                color: ink,
                borderRadius: boxRadius,
                boxSizing: "border-box",
                border: ring ? "clamp(2px, 0.06em, 4px) solid currentColor" : undefined,
                maxWidth: "100%",
              }}
            >
              {above ? <BoxLabel beside={false} label={unitLabel(config, part.key, part.value)} /> : null}
              <div className={beside ? `${number} shrink-0` : number} style={{ color: index === parts.length - 1 ? config.lastColor : config.digitColor }}>
                {pad(part.value)}
              </div>
              {above ? null : <BoxLabel beside={beside} label={unitLabel(config, part.key, part.value)} />}
            </div>
          ))}
        </div>
      </div>
    )
  } else if ((config.skin === "text" || config.skin === "banner") && (config.kind === "countdown" || config.kind === "countup")) {
    const parts = splitUnits(config, now)
    const line = parts.map((part) => `${part.value} ${unitLabel(config, part.key, part.value)}`).join(" ")
    const words = parts.map((part, index) => {
      const last = index === parts.length - 1
      return (
        <span key={part.key}>
          {index > 0 ? " " : null}
          <span style={last ? { color: config.lastColor } : undefined}>{part.value}</span> {unitLabel(config, part.key, part.value)}
        </span>
      )
    })
    if (config.skin === "text") {
      const named = config.showName && config.name ? `${config.name} ` : ""
      body = (
        <p className="w-full min-w-0 overflow-hidden text-center leading-none whitespace-nowrap" style={{ color: config.digitColor, fontSize: fitLineSize(`${named}${line}`) }}>
          {named ? <span style={{ color: config.nameColor }}>{config.name} </span> : null}
          {words}
        </p>
      )
    } else {
      body = (
        <div className="flex w-full min-w-0 flex-wrap items-center justify-between gap-x-4 gap-y-2">
          {config.showName ? (
            <div className="min-w-0 truncate text-left font-semibold" style={{ color: config.nameColor, fontSize: nameSize }}>
              {config.name}
            </div>
          ) : null}
          <div className="ml-auto min-w-0 text-right leading-snug wrap-break-word" style={{ color: config.digitColor, fontSize: "clamp(1rem, 4.4cqw, 2.75rem)" }}>
            {words}
          </div>
        </div>
      )
    }
  } else {
    const parts = splitUnits(config, now)
    body = (
      <div className="w-full min-w-0">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor, fontSize: nameSize }}>
            {config.name}
          </div>
        ) : null}
        <div
          className={config.skin === "horizontal" || config.layout !== "col" ? "flex w-full min-w-0 flex-nowrap items-start justify-between" : "flex w-full flex-col items-stretch gap-[0.35em]"}
          style={{ fontSize: unitFontSize(parts.length, config.skin !== "horizontal" && config.layout === "col") }}
        >
          {parts.map((part, index) => {
            const last = index === parts.length - 1
            const row = config.skin === "horizontal" || config.layout !== "col"
            return (
              <Fragment key={part.key}>
                {row && index > 0 ? (
                  <div className={`${number} shrink-0`} style={{ color: config.digitColor }} aria-hidden="true">
                    :
                  </div>
                ) : null}
                <div className={row ? "min-w-0 flex-1 text-center" : "w-full min-w-0 text-center"}>
                  <div className={number} style={{ color: last ? config.lastColor : config.digitColor }}>
                    {pad(part.value)}
                  </div>
                  <div
                    className="mt-[0.15em] max-w-full truncate tracking-wide uppercase opacity-70"
                    style={{ color: config.digitColor, fontSize: unitLabelSize }}
                  >
                    {unitLabel(config, part.key, part.value)}
                  </div>
                </div>
              </Fragment>
            )
          })}
        </div>
      </div>
    )
  }

  const buttonFill = config.buttonColor || config.lastColor
  const buttonLink =
    href && config.button ? (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => onButtonClick?.()}
        className="max-w-full truncate px-[1.15em] py-[0.5em] text-center font-semibold leading-none no-underline"
        style={{
          backgroundColor: buttonFill,
          color: config.buttonTextColor || buttonInk(buttonFill),
          borderRadius: config.radius,
          fontSize: "clamp(0.75rem, 4.2cqw, 1.05rem)",
        }}
      >
        {config.button}
      </a>
    ) : null
  const timerBody = href ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className="block min-w-0 max-w-full text-inherit no-underline">
      {body}
    </a>
  ) : (
    body
  )

  return (
    <>
    <div className="w-full" data-widget-frame role="group" aria-live="off" aria-label={widgetLabel(config)} style={frame}>
      {photo ? (
        <img alt="" src={photo.src} srcSet={photo.srcSet} sizes="100vw" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
      ) : null}
      <div className={config.buttonPlace === "beside" ? "relative flex w-full min-w-0 flex-wrap items-center justify-center gap-3" : "relative flex w-full min-w-0 flex-col items-center gap-3"}>
      {config.buttonPlace === "below" ? null : buttonLink}
      {timerBody}
      {config.buttonPlace === "below" ? buttonLink : null}
      {attribution ? (
        <a
          href={attributionHref || "https://countdownwidget.org"}
          target="_blank"
          rel="noopener noreferrer"
          className="basis-full text-center text-[10px] leading-none no-underline opacity-40"
          style={{ color: config.digitColor }}
        >
          countdownwidget.org
        </a>
      ) : null}
      </div>
    </div>
    {freeNote ? (
      <p className="mx-auto mt-3 max-w-sm px-4 text-center text-sm leading-5 text-muted-foreground">
        Your widget will contain a link to countdownwidget.org.
        <br />
        <Link href="/pricing" className="underline underline-offset-4">
          Upgrade to premium
        </Link>{" "}
        to remove it.
      </p>
    ) : null}
  </>
  )
}
