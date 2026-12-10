"use client"

import { useEffect, useState } from "react"
import { WidgetView } from "@/components/widget-view"
import type { WidgetConfig } from "@/lib/widget"

export function SavedTimer({
  config,
  publicId,
  preview = false,
  attribution = true,
}: {
  config: WidgetConfig
  publicId?: string
  preview?: boolean
  attribution?: boolean
}) {
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!publicId) return
    const body = JSON.stringify({ id: publicId })
    const blob = new Blob([body], { type: "application/json" })
    if (navigator.sendBeacon("/api/shown", blob)) return
    void fetch("/api/shown", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    })
  }, [publicId])

  return <WidgetView config={config} now={now} preview={preview} attribution={attribution} />
}
