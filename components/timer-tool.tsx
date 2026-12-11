"use client"

import { use, useEffect, useRef, useState } from "react"
import Link from "next/link"
import { browser } from "react-dom"
import { FullScreenButton } from "@/components/full-screen-button"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { durationSlug } from "@/lib/time"

function chime() {
  const context = new AudioContext()
  const oscillator = context.createOscillator()
  const gain = context.createGain()
  oscillator.frequency.value = 880
  oscillator.connect(gain)
  gain.connect(context.destination)
  gain.gain.setValueAtTime(0.05, context.currentTime)
  gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.7)
  oscillator.start()
  oscillator.stop(context.currentTime + 0.7)
}

function parts(total: number) {
  const safe = Math.max(0, total)
  return {
    hours: Math.floor(safe / 3600),
    minutes: Math.floor((safe % 3600) / 60),
    seconds: safe % 60,
  }
}

export function TimerTool({ initialSeconds }: { initialSeconds: number }) {
  use(browser("The timer runs in the browser."))
  const [remaining, setRemaining] = useState(initialSeconds)
  const [draft, setDraft] = useState(initialSeconds)
  const [running, setRunning] = useState(false)
  const finished = useRef(false)
  const remainingRef = useRef(initialSeconds)
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => {
      const next = Math.max(0, remainingRef.current - 1)
      remainingRef.current = next
      setRemaining(next)
      if (next === 0) {
        setRunning(false)
        if (!finished.current) {
          finished.current = true
          chime()
        }
      }
    }, 1000)
    return () => window.clearInterval(timer)
  }, [running])

  const shown = parts(running ? remaining : draft)
  const slug = durationSlug(Math.max(1, draft))

  function update(next: { hours?: number; minutes?: number; seconds?: number }) {
    const merged = { ...shown, ...next }
    const total = Math.max(0, merged.hours * 3600 + merged.minutes * 60 + merged.seconds)
    setDraft(total)
    if (!running) {
      remainingRef.current = total
      setRemaining(total)
    }
  }

  return (
    <div ref={stage} className="group/stage bg-background [&:fullscreen]:overflow-auto">
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col items-center justify-center gap-8 px-4 text-center group-[:fullscreen]/stage:min-h-dvh">
        <p className="w-full whitespace-nowrap text-center text-[min(16vw,28vh)] font-semibold tabular-nums leading-none tracking-tight">
            {String(parts(remaining).hours).padStart(2, "0")}:{String(parts(remaining).minutes).padStart(2, "0")}:
            {String(parts(remaining).seconds).padStart(2, "0")}
          </p>
          <div className="grid grid-cols-3 gap-3">
            <label className="grid gap-1 text-center text-xs text-muted-foreground">
              Hours
              <Input
                className="border-transparent bg-background text-center"
                type="number"
                min={0}
                value={shown.hours}
                disabled={running}
                onChange={(event) => update({ hours: Number(event.target.value) || 0 })}
              />
            </label>
            <label className="grid gap-1 text-center text-xs text-muted-foreground">
              Minutes
              <Input
                className="border-transparent bg-background text-center"
                type="number"
                min={0}
                value={shown.minutes}
                disabled={running}
                onChange={(event) => update({ minutes: Number(event.target.value) || 0 })}
              />
            </label>
            <label className="grid gap-1 text-center text-xs text-muted-foreground">
              Seconds
              <Input
                className="border-transparent bg-background text-center"
                type="number"
                min={0}
                value={shown.seconds}
                disabled={running}
                onChange={(event) => update({ seconds: Number(event.target.value) || 0 })}
              />
            </label>
          </div>
          <div className="flex flex-wrap justify-center gap-2">
            <Button type="button" className="rounded-full" onClick={() => { finished.current = false; setRunning(true) }} disabled={running || remaining <= 0}>
              Start
            </Button>
            <Button type="button" variant="secondary" className="rounded-full" onClick={() => setRunning(false)} disabled={!running}>
              Pause
            </Button>
            <Button
              type="button"
              variant="secondary"
              className="rounded-full"
              onClick={() => {
                setRunning(false)
                finished.current = false
                remainingRef.current = draft
                setRemaining(draft)
              }}
            >
              Reset
            </Button>
            <FullScreenButton target={stage} />
          </div>
          <p className="text-sm text-muted-foreground">
            Share this length at{" "}
            <Link href={`/${slug}`} className="text-foreground underline-offset-4 hover:underline">
              /{slug}
            </Link>
            . It chimes when it reaches zero.
          </p>
      </section>
    </div>
  )
}
