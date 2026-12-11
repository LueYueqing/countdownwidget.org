"use client"

import { use, useEffect, useRef, useState } from "react"
import { browser } from "react-dom"
import { FullScreenButton } from "@/components/full-screen-button"
import { Button } from "@/components/ui/button"

function format(ms: number): string {
  const total = Math.max(0, Math.floor(ms / 1000))
  const hours = Math.floor(total / 3600)
  const minutes = Math.floor((total % 3600) / 60)
  const seconds = total % 60
  const tenths = Math.floor((ms % 1000) / 100)
  const clock = [hours, minutes, seconds].map((part) => String(part).padStart(2, "0")).join(":")
  return `${clock}.${tenths}`
}

type Lap = { lap: number; split: number; total: number }

export function StopwatchTool() {
  use(browser("The stopwatch runs in the browser."))
  const [running, setRunning] = useState(false)
  const [elapsed, setElapsed] = useState(0)
  const [startedAt, setStartedAt] = useState(0)
  const [laps, setLaps] = useState<Lap[]>([])
  const stage = useRef<HTMLDivElement>(null)

  useEffect(() => {
    if (!running) return
    const timer = window.setInterval(() => setElapsed(Date.now() - startedAt), 100)
    return () => window.clearInterval(timer)
  }, [running, startedAt])

  function start() {
    setStartedAt(Date.now() - elapsed)
    setRunning(true)
  }

  function stop() {
    setRunning(false)
  }

  function reset() {
    setRunning(false)
    setElapsed(0)
    setLaps([])
  }

  function lap() {
    const previous = laps[0]?.total ?? 0
    setLaps((current) => [{ lap: current.length + 1, split: elapsed - previous, total: elapsed }, ...current])
  }

  return (
    <div ref={stage} className="group/stage bg-background [&:fullscreen]:overflow-auto">
      <section className="flex min-h-[calc(100svh-4rem)] w-full flex-col items-center justify-center px-4 text-center group-[:fullscreen]/stage:min-h-dvh">
        <p className="mt-4 w-full whitespace-nowrap text-center text-[min(13.5vw,24vh)] font-semibold tabular-nums leading-none tracking-tight">
          {format(elapsed)}
        </p>
          <div className="mt-6 flex flex-wrap justify-center gap-2">
            {running ? (
              <Button type="button" className="rounded-full" onClick={stop}>
                Stop
              </Button>
            ) : (
              <Button type="button" className="rounded-full" onClick={start}>
                Start
              </Button>
            )}
            <Button type="button" variant="secondary" className="rounded-full" onClick={lap} disabled={!running && elapsed === 0}>
              Lap
            </Button>
            <Button type="button" variant="secondary" className="rounded-full" onClick={reset}>
              Reset
            </Button>
            <FullScreenButton target={stage} />
          </div>
      </section>
      {laps.length > 0 ? (
        <div className="overflow-x-auto px-6">
          <table className="w-full text-left text-sm">
            <thead className="text-muted-foreground">
              <tr>
                <th className="py-2 font-medium">Lap</th>
                <th className="py-2 font-medium">Lap time</th>
                <th className="py-2 font-medium">Total</th>
              </tr>
            </thead>
            <tbody>
              {laps.map((item) => (
                <tr key={item.lap} className="border-t">
                  <td className="py-2 tabular-nums">{item.lap}</td>
                  <td className="py-2 tabular-nums">{format(item.split)}</td>
                  <td className="py-2 tabular-nums">{format(item.total)}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : null}
    </div>
  )
}
