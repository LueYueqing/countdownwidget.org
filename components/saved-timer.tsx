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
  const [now, setNow] = useState<number | null>(null)

  useEffect(() => {
    const tick = () => setNow(Date.now())
    tick()
    const timer = window.setInterval(tick, 250)
    return () => window.clearInterval(timer)
  }, [])

  useEffect(() => {
    if (!publicId || !shouldCountView(publicId)) return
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

  if (now === null) return null
  return <WidgetView config={config} now={now} preview={preview} attribution={attribution} />
}

const SHOW_GAP_MS = 60 * 60 * 1000

function shouldCountView(publicId: string) {
  const count = new URLSearchParams(window.location.search).get("count")
  if (count === "0") return false
  if (count === "1") return true
  return rememberView(publicId)
}

function rememberView(publicId: string) {
  const key = `cw-shown:${publicId}`
  const now = Date.now()
  try {
    const previous = Number(localStorage.getItem(key) || 0)
    if (previous && now - previous < SHOW_GAP_MS) return false
    localStorage.setItem(key, String(now))
    return true
  } catch {
    return false
  }
}
