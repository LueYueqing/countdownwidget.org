"use client"

import { useEffect, useState } from "react"

export function LastShown({ at }: { at: string | null }) {
  const [label, setLabel] = useState<string | null>(null)

  useEffect(() => {
    if (!at) return
    setLabel(new Date(at).toLocaleString(undefined, { dateStyle: "medium", timeStyle: "short" }))
  }, [at])

  if (!at) return <p className="text-xs text-muted-foreground">Not shown yet</p>
  return (
    <p className="text-xs text-muted-foreground">
      Last shown <time dateTime={at}>{label ?? "…"}</time>
    </p>
  )
}
