"use client"

import { useEffect, useState } from "react"
import Link from "next/link"

export function MissingPage() {
  const [now, setNow] = useState<Date | null>(null)

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const timer = window.setInterval(tick, 250)
    return () => window.clearInterval(timer)
  }, [])

  const time = now
    ? new Intl.DateTimeFormat(undefined, { hour: "numeric", minute: "2-digit", second: "2-digit" }).format(now)
    : "00:00:00"
  const date = now
    ? new Intl.DateTimeFormat(undefined, { weekday: "long", month: "long", day: "numeric" }).format(now)
    : ""

  return (
    <div className="mx-auto flex w-full max-w-3xl flex-col items-center px-6 py-16">
      <p className="w-full text-center font-semibold tabular-nums leading-none" style={{ fontSize: "clamp(2.75rem, 12vw, 6.5rem)" }}>
        {time}
      </p>
      <p className="mt-4 text-center text-sm text-muted-foreground">{date}</p>
      <h1 className="mt-10 text-2xl font-semibold tracking-tight">Page not found</h1>
      <p className="mt-3 text-center text-sm leading-6 text-muted-foreground">That address is not on this site.</p>
      <p className="mt-4 text-sm">
        <Link href="/" className="underline-offset-4 hover:underline">
          Back to the countdown
        </Link>
      </p>
    </div>
  )
}
