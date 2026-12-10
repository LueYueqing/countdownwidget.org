"use client"

import { useEffect, useState } from "react"

export function LastShown({ at, count }: { at: string | null; count: number }) {
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (!at) return
    setLabel(new Date(at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }))
  }, [at])

  if (!count) return <p className="text-xs text-muted-foreground">Not shown yet</p>
  const times = count === 1 ? "1 time" : `${count} times`
  return (
    <p className="text-xs text-muted-foreground">
      Shown {times}
      {at ? (
        <>
          {" "}
          · Last shown <time dateTime={at}>{label ?? "…"}</time>
        </>
      ) : null}
    </p>
  )
}
