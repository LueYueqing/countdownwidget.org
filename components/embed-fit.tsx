"use client"

import { useEffect, useRef, type ReactNode } from "react"

export function EmbedFit({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.parent === window) return
    const send = () => {
      const height = Math.ceil(el.getBoundingClientRect().height)
      if (height < 1) return
      window.parent.postMessage({ source: "countdownwidget", height }, "*")
    }
    send()
    const observer = new ResizeObserver(send)
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <div ref={ref} className="w-full">
      {children}
    </div>
  )
}
