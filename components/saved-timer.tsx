"use client"

import { useEffect, useState } from "react"
import { WidgetView } from "@/components/widget-view"
import { timerPath, type WidgetConfig } from "@/lib/widget"

export function SavedTimer({
  config,
  slug,
  preview = false,
  attribution = true,
}: {
  config: WidgetConfig
  slug?: string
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
    if (!slug || !shouldCountView(slug)) return
    const body = JSON.stringify({ id: slug })
    const blob = new Blob([body], { type: "application/json" })
    if (navigator.sendBeacon("/api/shown", blob)) return
    void fetch("/api/shown", {
      method: "POST",
      headers: { "content-type": "application/json" },
      body,
      keepalive: true,
    })
  }, [slug])

  if (now === null) return null
  const attributionHref = slug ? `https://countdownwidget.org${timerPath(config.kind, slug)}` : undefined
  return (
    <WidgetView
      config={config}
      now={now}
      preview={preview}
      attribution={attribution}
      attributionHref={attributionHref}
      onButtonClick={slug && !preview ? () => noteButtonClick(slug) : undefined}
    />
  )
}

function noteButtonClick(slug: string) {
  const body = JSON.stringify({ id: slug })
  try {
    const blob = new Blob([body], { type: "application/json" })
    if (navigator.sendBeacon("/api/clicked", blob)) return
  } catch {
    // The button still opens. A failed report is only a missing total.
  }
  void fetch("/api/clicked", {
    method: "POST",
    headers: { "content-type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {})
}

const SHOW_GAP_MS = 60 * 60 * 1000

function shouldCountView(slug: string) {
  const count = new URLSearchParams(window.location.search).get("count")
  if (count === "0") return false
  if (count === "1") return true
  return rememberView(slug)
}

function rememberView(slug: string) {
  const key = `cw-shown:${slug}`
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
