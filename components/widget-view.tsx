import { Fragment, type CSSProperties, type ReactNode } from "react"
import Link from "next/link"
import { formatClock } from "@/lib/time"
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

function pad(value: number): string {
  return String(value).padStart(2, "0")
}

export function WidgetView({
  config,
  now,
  preview = false,
  freeNote = false,
}: {
  config: WidgetConfig
  now: number
  preview?: boolean
  freeNote?: boolean
}) {
  const preset = BACKGROUNDS.find((item) => item.id === config.background)
  const href = safeHttpUrl(config.href)
  const figure = preview
    ? "text-[clamp(2.75rem,4.5vw,6rem)] font-semibold tabular-nums leading-none"
    : "text-[clamp(2rem,5vw,3.5rem)] font-semibold tabular-nums leading-none"
  const digits = preview
    ? "text-[clamp(5.5rem,9vw,12rem)] font-semibold tabular-nums leading-none"
    : "text-[clamp(4rem,10vw,7rem)] font-semibold tabular-nums leading-none"
  const nameClass = preview ? "mb-6 text-center text-xl" : "mb-3 text-center text-sm"
  const frame: CSSProperties = preview
    ? {
        width: "100%",
        minHeight: "100%",
        flex: "1 1 auto",
        padding: "2.5rem",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        borderRadius: 0,
        border: config.borderWidth ? `${config.borderWidth}px solid ${config.borderColor}` : "0",
        backgroundColor: config.transparent ? "transparent" : config.backgroundColor,
        backgroundImage: preset?.image,
        backgroundSize: "cover",
        fontFamily: FONTS[config.font],
        boxSizing: "border-box",
      }
    : {
        width: `${config.width}${config.widthUnit}`,
        maxWidth: "100%",
        minHeight: `${config.height}${config.heightUnit}`,
        padding: `${config.pad}${config.padUnit}`,
        borderRadius: 16,
        border: config.borderWidth ? `${config.borderWidth}px solid ${config.borderColor}` : "0",
        backgroundColor: config.transparent ? "transparent" : config.backgroundColor,
        backgroundImage: preset?.image,
        backgroundSize: "cover",
        fontFamily: FONTS[config.font],
        boxSizing: "border-box",
      }

  let body: ReactNode
  if (config.kind === "clock") {
    const clock = formatClock(now, config.timezone, config.hour12)
    body = (
      <div className="text-center">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor }}>
            {config.name}
          </div>
        ) : null}
        <div className={figure} style={{ color: config.digitColor }}>
          {clock.time}
        </div>
        {config.showDate ? (
          <div className="mt-2 text-sm" style={{ color: config.nameColor }}>
            {clock.date}
          </div>
        ) : null}
      </div>
    )
  } else if (config.kind === "ticker") {
    const ticker = tickerNumber(config, now)
    body = (
      <div className="text-center">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor }}>
            {config.name}
          </div>
        ) : null}
        <div className={figure}>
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
      <div className="w-full">
        {config.showName ? (
          <div className={nameClass} style={{ color: config.nameColor }}>
            {config.name}
          </div>
        ) : null}
        <div className={config.layout === "col" ? "flex w-full flex-col items-center gap-6" : "flex w-full flex-wrap items-start justify-evenly"}>
          {parts.map((part, index) => {
            const last = index === parts.length - 1
            return (
              <Fragment key={part.key}>
                {config.layout !== "col" && index > 0 ? (
                  <div className={digits} style={{ color: config.digitColor }} aria-hidden="true">
                    :
                  </div>
                ) : null}
                <div className="text-center">
                  <div className={digits} style={{ color: last ? config.lastColor : config.digitColor }}>
                    {pad(part.value)}
                  </div>
                  <div
                    className={preview ? "mt-3 text-sm tracking-wide uppercase opacity-70" : "mt-1 text-[11px] tracking-wide uppercase opacity-70"}
                    style={{ color: config.digitColor }}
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
    <div className={preview ? "h-full w-full" : undefined} style={frame}>
      {href ? (
        <a href={href} target="_blank" rel="noopener noreferrer" className="block w-full text-inherit no-underline">
          {body}
        </a>
      ) : (
        body
      )}
      <a href="https://countdownwidget.org" className="mt-3 block text-center text-[10px] no-underline opacity-60" style={{ color: config.digitColor }}>
        countdownwidget.org
      </a>
      {freeNote ? (
        <p className="mt-4 max-w-sm px-4 text-center text-sm leading-5" style={{ color: config.digitColor }}>
          Your widget will contain a link to countdownwidget.org.
          <br />
          <Link href="/pricing" className="underline underline-offset-4">
            Upgrade to premium
          </Link>{" "}
          to remove it.
        </p>
      ) : null}
    </div>
  )
}
