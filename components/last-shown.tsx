"use client"

import { useEffect, useState } from "react"

export function LastShown({ at, count, clicks = 0 }: { at: string | null; count: number; clicks?: number }) {
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (!at) return
    setLabel(new Date(at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }))
  }, [at])

  if (!count) return <p className="text-xs text-muted-foreground">Not shown yet. Button clicks: {clicks}.</p>
  const times = count === 1 ? "1 view" : `${count} views`
  const clicked = clicks === 1 ? "1 button click" : `${clicks} button clicks`
  return (
    <p className="text-xs text-muted-foreground">
      {times}
      {at ? (
        <>
          {" "}
          · Last view <time dateTime={at}>{label ?? "…"}</time>
        </>
      ) : null}
      {" · "}
      {clicked}. A view is at most once an hour in that browser, not every request and not a count of people who saw it on screen. Clicks are button presses. These are running totals, not a date range.
    </p>
  )
}
