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
    <div className="w-full" style={{ containerType: "inline-size" }}>
      <div className="w-full text-center font-semibold tabular-nums leading-none" style={{ fontSize: "clamp(2rem, 14cqw, 6rem)" }}>
        {time}
      </div>
    </div>
  )
}
