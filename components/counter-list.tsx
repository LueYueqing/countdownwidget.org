"use client"

import { useMemo, useState } from "react"
import Link from "next/link"
import { Copy, ExternalLink, Pencil } from "lucide-react"
import { DeleteCounter } from "@/components/delete-counter"
import { LastShown } from "@/components/last-shown"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cloneCounter, removeCounter } from "@/lib/counter-actions"
import type { MadeTimer } from "@/lib/counters"
import { formatWhen, zonedToUtc } from "@/lib/time"
import { activityScript, countdownEnded, toolPath, type WidgetConfig } from "@/lib/widget"

const STATUSES = ["All", "Running", "Repeats", "Ended", "Counting up", "Count up", "Clock", "Ticker", "Message", "Hidden"]

function timerStatus(config: WidgetConfig, now: number) {
  if (config.kind === "clock") return "Clock"
  if (config.kind === "ticker") return "Ticker"
  if (config.kind === "countup") return "Count up"
  const pinned = zonedToUtc(config.date, config.time, config.timezone)
  if (config.finish === "repeat") return "Repeats"
  if (config.finish === "countup" && now > pinned) return "Counting up"
  if (countdownEnded(config, now)) {
    if (config.finish === "message") return "Message"
    if (config.finish === "hide") return "Hidden"
    return "Ended"
  }
  return "Running"
}

function targetLabel(config: WidgetConfig) {
  if (config.kind !== "countdown" && config.kind !== "countup") return config.kind
  return `${formatWhen(zonedToUtc(config.date, config.time, config.timezone), config.timezone)} (${config.timezone})`
}

export function CounterList({ counters }: { counters: MadeTimer[] }) {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("All")
  const [copied, setCopied] = useState("")
  const now = useMemo(() => Date.now(), [])
  const rows = counters.map((counter) => ({ ...counter, status: timerStatus(counter.config, now) }))
  const needle = query.trim().toLowerCase()
  const visible = rows.filter((counter) => {
    if (status !== "All" && counter.status !== status) return false
    if (!needle) return true
    return counter.name.toLowerCase().includes(needle) || counter.slug.includes(needle)
  })

  async function copyEmbed(counter: MadeTimer) {
    await navigator.clipboard.writeText(activityScript(window.location.origin, counter.slug))
    setCopied(counter.slug)
  }

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-2">
        <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or code" className="max-w-xs" />
        <select className="h-8 rounded-lg bg-muted px-2.5 text-sm" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Status">
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      {visible.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No timers match.</p>
      ) : (
        <ul className="mt-4 divide-y">
          {visible.map((counter) => (
            <li key={counter.slug} className="py-3">
              <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2">
                <Link href={counter.path} className="min-w-0 font-medium hover:underline">
                  {counter.name}
                </Link>
                <div className="flex flex-wrap items-center gap-1">
                  <Button variant="ghost" size="sm" render={<Link href={`${toolPath(counter.kind)}?edit=${counter.slug}`} />}>
                    <Pencil data-icon="inline-start" />
                    Edit
                  </Button>
                  <Button type="button" variant="ghost" size="sm" onClick={() => copyEmbed(counter)}>
                    <Copy data-icon="inline-start" />
                    {copied === counter.slug ? "Copied" : "Copy embed"}
                  </Button>
                  <form action={cloneCounter}>
                    <input type="hidden" name="id" value={counter.slug} />
                    <Button type="submit" variant="ghost" size="sm">
                      <Copy data-icon="inline-start" />
                      Clone
                    </Button>
                  </form>
                  <DeleteCounter id={counter.slug} name={counter.name} action={removeCounter} />
                  <Button variant="ghost" size="sm" render={<Link href={counter.path} target="_blank" rel="noreferrer" />}>
                    <ExternalLink data-icon="inline-start" />
                    Open link
                  </Button>
                </div>
              </div>
              <p className="text-xs text-muted-foreground">
                {counter.status} · {targetLabel(counter.config)}
                {counter.updatedAt ? ` · Saved ${counter.updatedAt.slice(0, 16).replace("T", " ")} UTC` : ""}
              </p>
              <LastShown at={counter.lastShownAt ?? null} count={counter.shownCount ?? 0} clicks={counter.clickCount ?? 0} />
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
