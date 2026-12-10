"use client"

import { useEffect, useState } from "react"
import { WidgetView } from "@/components/widget-view"
import type { WidgetConfig } from "@/lib/widget"

export function SavedTimer({
  config,
  preview = false,
  attribution = true,
}: {
  config: WidgetConfig
  preview?: boolean
  attribution?: boolean
}) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [])

  return <WidgetView config={config} now={now} preview={preview} attribution={attribution} />
}
