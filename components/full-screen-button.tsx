"use client"

import { useEffect, useState, type RefObject } from "react"
import { Maximize2, Minimize2 } from "lucide-react"
import { Button } from "@/components/ui/button"

type FullscreenNode = HTMLElement & { webkitRequestFullscreen?: () => void }
type FullscreenDocument = Document & { webkitFullscreenElement?: Element | null; webkitExitFullscreen?: () => void }

function fullscreenElement() {
  const doc = document as FullscreenDocument
  return document.fullscreenElement ?? doc.webkitFullscreenElement ?? null
}

function supported() {
  const proto = HTMLElement.prototype as FullscreenNode
  return typeof document !== "undefined" && ("requestFullscreen" in proto || "webkitRequestFullscreen" in proto)
}

export function FullScreenButton({ target }: { target: RefObject<HTMLElement | null> }) {
  const [full, setFull] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    setReady(supported())
    function onChange() {
      setFull(fullscreenElement() === target.current)
    }
    document.addEventListener("fullscreenchange", onChange)
    document.addEventListener("webkitfullscreenchange", onChange)
    return () => {
      document.removeEventListener("fullscreenchange", onChange)
      document.removeEventListener("webkitfullscreenchange", onChange)
    }
  }, [target])

  if (!ready) return null

  async function toggle() {
    const node = target.current as FullscreenNode | null
    if (!node) return
    try {
      if (fullscreenElement()) {
        const doc = document as FullscreenDocument
        if (document.exitFullscreen) await document.exitFullscreen()
        else doc.webkitExitFullscreen?.()
        return
      }
      if (node.requestFullscreen) await node.requestFullscreen()
      else node.webkitRequestFullscreen?.()
    } catch {
      setFull(fullscreenElement() === node)
    }
  }

  return (
    <Button type="button" variant="secondary" className="rounded-full" aria-pressed={full} onClick={toggle}>
      {full ? <Minimize2 data-icon="inline-start" /> : <Maximize2 data-icon="inline-start" />}
      {full ? "Exit" : "Full screen"}
    </Button>
  )
}
