import { Fragment, type CSSProperties, type ReactNode } from "react"
import Link from "next/link"
import { formatClock } from "@/lib/time"
import { photoSources } from "@/lib/background-photo"
import {
  BACKGROUNDS,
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

function pad(value: number): string {
  return String(value).padStart(2, "0")
}

function unitFontSize(count: number, stacked: boolean): string {
  const em = stacked ? 2.6 : Math.max(count, 1) * 1.85 + Math.max(count - 1, 0) * 0.5
  return `clamp(0.7rem, ${(82 / em).toFixed(2)}cqw, 12rem)`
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

export function WidgetView({
  config,
  now,
  preview = false,
  freeNote = false,
  attribution = true,
}: {
  config: WidgetConfig
  now: number
  preview?: boolean
  freeNote?: boolean
  attribution?: boolean
}) {
  const preset = BACKGROUNDS.find((item) => item.id === config.background)
  const photo = photoSources(config.photo)
  const href = safeHttpUrl(config.href)
  const figure = "font-semibold tabular-nums leading-none"
  const figureSize = "clamp(0.875rem, 14cqw, 6rem)"
  const number = "text-[1em] font-semibold tabular-nums leading-none"
  const nameClass = `${preview ? "mb-2" : "mb-1"} w-full min-w-0 max-w-full truncate text-center leading-tight`
  const nameSize = nameFontSize(config.name)
  const frame: CSSProperties = {
    width: preview ? "100%" : `${config.width}${config.widthUnit}`,
    maxWidth: "100%",
    padding: preview ? "0.375rem 0.25rem" : `${config.pad}${config.padUnit}`,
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
  if (config.kind === "clock") {
    const clock = formatClock(now, config.timezone, config.hour12)
    body = (
      <div className="w-full min-w-0 text-center">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor, fontSize: nameSize }}>
            {config.name}
          </div>
        ) : null}
        <div className={figure} style={{ color: config.digitColor, fontSize: figureSize }}>
          {clock.time}
        </div>
        {config.showDate ? (
          <div className="mt-2 w-full truncate text-center text-sm" style={{ color: config.nameColor }}>
            {clock.date}
          </div>
        ) : null}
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
          className={config.layout === "col" ? "flex w-full flex-col items-center gap-[0.35em]" : "flex w-full flex-nowrap items-start justify-evenly"}
          style={{ fontSize: unitFontSize(parts.length, config.layout === "col") }}
        >
          {parts.map((part, index) => {
            const last = index === parts.length - 1
            return (
              <Fragment key={part.key}>
                {config.layout !== "col" && index > 0 ? (
                  <div className={number} style={{ color: config.digitColor }} aria-hidden="true">
                    :
                  </div>
                ) : null}
                <div className="min-w-0 max-w-[1.85em] text-center">
                  <div className={number} style={{ color: last ? config.lastColor : config.digitColor }}>
                    {pad(part.value)}
                  </div>
                  <div
                    className="mt-[0.15em] max-w-full truncate tracking-wide uppercase opacity-70"
                    style={{ color: config.digitColor, fontSize: "clamp(0.55rem, 0.36em, 2.25rem)" }}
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

  return (
    <>
    <div className="w-full" data-widget-frame style={frame}>
      {photo ? (
        <img alt="" src={photo.src} srcSet={photo.srcSet} sizes="100vw" className="pointer-events-none absolute inset-0 h-full w-full object-cover" />
      ) : null}
      <div className="relative flex w-full flex-col items-center">
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block w-full text-inherit no-underline">
          {body}
        </a>
      ) : (
        body
      )}
      {href && config.button ? (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="max-w-full truncate rounded-full px-[1.15em] py-[0.5em] text-center font-semibold leading-none no-underline"
          style={{
            backgroundColor: config.lastColor,
            color: buttonInk(config.lastColor),
            fontSize: "clamp(0.75rem, 4.2cqw, 1.05rem)",
            marginTop: "clamp(0.5rem, 2.5cqw, 1.25rem)",
          }}
        >
          {config.button}
        </a>
      ) : null}
      {attribution ? (
        <a
          href="https://countdownwidget.org"
          className="block text-center text-[10px] leading-none no-underline opacity-40"
          style={{ color: config.digitColor, marginTop: "clamp(0.375rem, 2cqw, 1.5rem)" }}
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
