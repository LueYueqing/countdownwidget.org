"use client"

import { useEffect, useState } from "react"

export function LiveClock() {
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = window.setInterval(tick, 250)
    return () => window.clearInterval(timer)
  }, [])

  if (now === null) return null
  const time = new Intl.DateTimeFormat(undefined, {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hourCycle: "h23",
  }).format(new Date(now))
  return (
    <div className="flex w-full flex-col items-center" style={{ containerType: "inline-size" }}>
      <div className="w-full text-center font-semibold tabular-nums leading-none" style={{ fontSize: "clamp(2rem, 14cqw, 6rem)" }}>
        {time}
      </div>
      <p className="text-center font-medium leading-snug" style={{ fontSize: "clamp(0.875rem, 3.2cqw, 1.25rem)", marginTop: "clamp(0.75rem, 3cqw, 1.5rem)" }}>
        This timer has ended.
      </p>
      <a
        href="https://countdownwidget.org"
        target="_blank"
        rel="noopener noreferrer"
        className="block text-center text-[10px] leading-none no-underline opacity-40"
        style={{ marginTop: "clamp(0.375rem, 2cqw, 1.5rem)" }}
      >
        countdownwidget.org
      </a>
    </div>
  )
}
