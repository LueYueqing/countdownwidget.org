"use client"

import { use, useEffect, useState } from "react"
import { browser } from "react-dom"
import { configFromSearch } from "@/lib/widget"
import { EmbedFit } from "@/components/embed-fit"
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
    <EmbedFit>
      <WidgetView config={config} now={now} />
    </EmbedFit>
  )
}
