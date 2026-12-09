"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { Maximize2, Minimize2, Pencil, Plus, Share2, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { Logo } from "@/components/logo"
import { activityScript, configToSearch, toolPath, type BuilderKind, type WidgetConfig } from "@/lib/widget"

const nextTimer: Record<BuilderKind, string> = {
  countdown: "New countdown",
  countup: "New count up",
  clock: "New clock",
  ticker: "New ticker",
}

export function PublicTimerBar({
  kind,
  publicId,
  path,
  config,
}: {
  kind: BuilderKind
  publicId: string
  path: string
  config: WidgetConfig
}) {
  const [open, setOpen] = useState(false)
  const [copied, setCopied] = useState("")
  const [full, setFull] = useState(false)
  const [origin, setOrigin] = useState("")

  useEffect(() => {
    setOrigin(window.location.origin)
  }, [])

  useEffect(() => {
    function onChange() {
      setFull(document.fullscreenElement != null)
    }
    document.addEventListener("fullscreenchange", onChange)
    return () => document.removeEventListener("fullscreenchange", onChange)
  }, [])

  useEffect(() => {
    if (!open) return
    function onKey(event: KeyboardEvent) {
      if (event.key === "Escape") setOpen(false)
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [open])

  const share = origin ? `${origin}${path}` : path
  const embed = origin ? activityScript(origin, config, publicId, path) : ""
  const editHref = `${toolPath(kind)}?${configToSearch(config)}`

  async function copy(value: string, label: string) {
    await navigator.clipboard.writeText(value)
    setCopied(label)
  }

  async function toggleFull() {
    if (document.fullscreenElement) {
      await document.exitFullscreen()
      return
    }
    await document.documentElement.requestFullscreen()
  }

  return (
    <>
      <footer className="grid h-11 shrink-0 grid-cols-[1fr_auto_1fr] items-center gap-3 bg-neutral-600 px-4 text-sm text-white">
        <div className="flex min-w-0 items-center gap-4">
          <button type="button" className="inline-flex items-center gap-1.5 hover:underline" onClick={() => setOpen(true)}>
            <Share2 className="size-3.5" aria-hidden="true" />
            Share
          </button>
          <Link href={toolPath(kind)} className="inline-flex items-center gap-1.5 hover:underline">
            <Plus className="size-3.5" aria-hidden="true" />
            {nextTimer[kind]}
          </Link>
        </div>
        <Link href="/" aria-label="Countdown Widget" className="justify-self-center">
          <Logo light />
        </Link>
        <div className="flex items-center justify-end gap-1">
          <Link href={editHref} aria-label="Edit" title="Edit" className="rounded-md p-2 hover:bg-white/10">
            <Pencil className="size-4" aria-hidden="true" />
          </Link>
          <button type="button" aria-label={full ? "Exit full screen" : "Full screen"} title={full ? "Exit full screen" : "Full screen"} className="rounded-md p-2 hover:bg-white/10" onClick={toggleFull}>
            {full ? <Minimize2 className="size-4" aria-hidden="true" /> : <Maximize2 className="size-4" aria-hidden="true" />}
          </button>
        </div>
      </footer>
      {open ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-6" role="dialog" aria-modal="true" aria-labelledby="public-share-title">
          <Card className="w-full max-w-xl">
            <CardHeader>
              <div className="flex items-center justify-between gap-3">
                <CardTitle id="public-share-title">Share</CardTitle>
                <Button type="button" variant="ghost" size="icon" aria-label="Close" onClick={() => setOpen(false)}>
                  <X className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="grid gap-4">
              <label className="grid gap-1.5 text-sm">
                Share link
                <span className="flex gap-2">
                  <Input readOnly value={share} />
                  <Button type="button" onClick={() => copy(share, "link")}>
                    {copied === "link" ? "Copied" : "Copy"}
                  </Button>
                </span>
              </label>
              <label className="grid gap-1.5 text-sm">
                Embed code
                <Textarea readOnly value={embed} className="min-h-28 font-mono text-xs" />
                <Button type="button" className="justify-self-start" onClick={() => copy(embed, "code")}>
                  {copied === "code" ? "Copied" : "Copy"}
                </Button>
              </label>
            </CardContent>
          </Card>
        </div>
      ) : null}
    </>
  )
}
