"use client"

import { use, useEffect, useState } from "react"
import { browser } from "react-dom"
import { configFromSearch } from "@/lib/widget"
import { WidgetView } from "@/components/widget-view"

export function EmbedFrame() {
  use(browser("The embed reads its settings from the address."))
  const [now, setNow] = useState(() => Date.now())
  const [config] = useState(() => configFromSearch(window.location.search, "countdown"))

  useEffect(() => {
    const timer = window.setInterval(() => setNow(Date.now()), 250)
    return () => window.clearInterval(timer)
  }, [])

  return (
    <div className="flex min-h-screen items-center justify-center p-2">
      <WidgetView config={config} now={now} />
    </div>
  )
}
