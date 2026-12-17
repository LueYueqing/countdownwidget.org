"use client"

import { useEffect, useMemo, useState } from "react"
import Link from "next/link"
import { ArrowDown, ArrowUp, ArrowUpDown, Copy, ExternalLink, Pencil } from "lucide-react"
import { DeleteCounter } from "@/components/delete-counter"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { cloneCounter, removeCounter } from "@/lib/counter-actions"
import type { MadeTimer } from "@/lib/counters"
import { formatWhen, zonedToUtc } from "@/lib/time"
import { activityScript, countdownEnded, toolPath, type WidgetConfig } from "@/lib/widget"

const STATUSES = ["All", "Running", "Repeats", "Ended", "Counting up", "Count up", "Clock", "Ticker", "Message", "Hidden"]
const PAGE_SIZE = 20

type SortKey = "name" | "status" | "views" | "clicks" | "lastView" | "created" | "updated"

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

function stamp(value: string | null | undefined) {
  if (!value) return 0
  const time = Date.parse(value)
  return Number.isNaN(time) ? 0 : time
}

function formatStamp(value: string | null | undefined) {
  if (!value) return "—"
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return date.toLocaleString(undefined, {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
  })
}

function SortIcon({ active, dir }: { active: boolean; dir: "asc" | "desc" }) {
  if (!active) return <ArrowUpDown className="size-3.5 opacity-40" aria-hidden="true" />
  return dir === "asc" ? <ArrowUp className="size-3.5" aria-hidden="true" /> : <ArrowDown className="size-3.5" aria-hidden="true" />
}

function SortHeader({
  label,
  column,
  sortKey,
  sortDir,
  onSort,
  className,
}: {
  label: string
  column: SortKey
  sortKey: SortKey
  sortDir: "asc" | "desc"
  onSort: (column: SortKey) => void
  className?: string
}) {
  const active = sortKey === column
  return (
    <th className={className ?? "px-3 py-2 font-medium"}>
      <button
        type="button"
        className="inline-flex items-center gap-1 hover:text-foreground"
        onClick={() => onSort(column)}
        aria-label={`Sort by ${label}`}
      >
        {label}
        <SortIcon active={active} dir={sortDir} />
      </button>
    </th>
  )
}

export function CounterList({ counters }: { counters: MadeTimer[] }) {
  const [query, setQuery] = useState("")
  const [status, setStatus] = useState("All")
  const [copied, setCopied] = useState("")
  const [sortKey, setSortKey] = useState<SortKey>("updated")
  const [sortDir, setSortDir] = useState<"asc" | "desc">("desc")
  const [page, setPage] = useState(1)
  const now = useMemo(() => Date.now(), [])
  const rows = useMemo(
    () => counters.map((counter) => ({ ...counter, status: timerStatus(counter.config, now) })),
    [counters, now],
  )
  const needle = query.trim().toLowerCase()
  const visible = useMemo(() => {
    const filtered = rows.filter((counter) => {
      if (status !== "All" && counter.status !== status) return false
      if (!needle) return true
      return counter.name.toLowerCase().includes(needle) || counter.slug.includes(needle)
    })
    const ranked = [...filtered].sort((a, b) => {
      let cmp = 0
      if (sortKey === "name") cmp = a.name.localeCompare(b.name)
      else if (sortKey === "status") cmp = a.status.localeCompare(b.status)
      else if (sortKey === "views") cmp = (a.shownCount ?? 0) - (b.shownCount ?? 0)
      else if (sortKey === "clicks") cmp = (a.clickCount ?? 0) - (b.clickCount ?? 0)
      else if (sortKey === "lastView") cmp = stamp(a.lastShownAt) - stamp(b.lastShownAt)
      else if (sortKey === "created") cmp = stamp(a.createdAt) - stamp(b.createdAt)
      else cmp = stamp(a.updatedAt) - stamp(b.updatedAt)
      return sortDir === "asc" ? cmp : -cmp
    })
    return ranked
  }, [needle, rows, sortDir, sortKey, status])
  const pageCount = Math.max(1, Math.ceil(visible.length / PAGE_SIZE))
  const safePage = Math.min(page, pageCount)
  const pageRows = visible.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE)
  const from = visible.length === 0 ? 0 : (safePage - 1) * PAGE_SIZE + 1
  const to = Math.min(safePage * PAGE_SIZE, visible.length)

  useEffect(() => {
    setPage(1)
  }, [needle, status, sortKey, sortDir])

  useEffect(() => {
    if (page > pageCount) setPage(pageCount)
  }, [page, pageCount])

  function onSort(column: SortKey) {
    if (sortKey === column) {
      setSortDir((dir) => (dir === "asc" ? "desc" : "asc"))
      return
    }
    setSortKey(column)
    setSortDir(column === "name" || column === "status" ? "asc" : "desc")
  }

  async function copyEmbed(counter: MadeTimer) {
    await navigator.clipboard.writeText(activityScript(window.location.origin, counter.slug))
    setCopied(counter.slug)
  }

  return (
    <div className="mt-2 grid gap-3">
      <div className="grid grid-cols-1 gap-2 sm:flex sm:flex-wrap sm:items-center">
        <Input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search name or code" className="sm:max-w-xs" />
        <select className="h-10 w-full rounded-lg bg-muted px-2.5 text-sm sm:h-8 sm:w-auto" value={status} onChange={(event) => setStatus(event.target.value)} aria-label="Status">
          {STATUSES.map((item) => (
            <option key={item} value={item}>
              {item}
            </option>
          ))}
        </select>
      </div>
      <p className="text-xs leading-5 text-muted-foreground">
        A view is at most once an hour in that browser, not every request and not a count of people who saw it on screen. Clicks are button presses. These are running totals, not a date range. Click a column header to sort. {PAGE_SIZE} timers per page.
      </p>
      {visible.length === 0 ? (
        <p className="text-sm text-muted-foreground">No timers match.</p>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
            <table className="w-full min-w-[1080px] text-left text-sm">
              <thead className="bg-muted/60 text-xs text-muted-foreground">
                <tr>
                  <SortHeader label="Name" column="name" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  <SortHeader label="Status" column="status" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  <th className="px-3 py-2 font-medium">Target</th>
                  <SortHeader label="Views" column="views" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  <SortHeader label="Clicks" column="clicks" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  <SortHeader label="Last view" column="lastView" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  <SortHeader label="Created" column="created" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  <SortHeader label="Updated" column="updated" sortKey={sortKey} sortDir={sortDir} onSort={onSort} />
                  <th className="px-3 py-2 font-medium">Actions</th>
                </tr>
              </thead>
              <tbody>
                {pageRows.map((counter) => (
                  <tr key={counter.slug} className="border-t align-top">
                    <td className="px-3 py-2">
                      <Link href={counter.path} className="font-medium break-words underline-offset-4 hover:underline">
                        {counter.name}
                      </Link>
                      <p className="text-xs text-muted-foreground">{counter.slug}</p>
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap">{counter.status}</td>
                    <td className="max-w-56 px-3 py-2 text-xs break-words text-muted-foreground">{targetLabel(counter.config)}</td>
                    <td className="px-3 py-2 tabular-nums">{counter.shownCount ?? 0}</td>
                    <td className="px-3 py-2 tabular-nums">{counter.clickCount ?? 0}</td>
                    <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                      {counter.lastShownAt ? <time dateTime={counter.lastShownAt}>{formatStamp(counter.lastShownAt)}</time> : "—"}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                      {counter.createdAt ? <time dateTime={counter.createdAt}>{formatStamp(counter.createdAt)}</time> : "—"}
                    </td>
                    <td className="px-3 py-2 whitespace-nowrap text-muted-foreground">
                      {counter.updatedAt ? <time dateTime={counter.updatedAt}>{formatStamp(counter.updatedAt)}</time> : "—"}
                    </td>
                    <td className="px-3 py-2">
                      <div className="flex flex-wrap gap-1">
                        <Button variant="ghost" size="sm" className="h-7" render={<Link href={`${toolPath(counter.kind)}?edit=${counter.slug}`} />}>
                          <Pencil data-icon="inline-start" />
                          Edit
                        </Button>
                        <Button type="button" variant="ghost" size="sm" className="h-7" onClick={() => copyEmbed(counter)}>
                          <Copy data-icon="inline-start" />
                          {copied === counter.slug ? "Copied" : "Copy"}
                        </Button>
                        <form action={cloneCounter}>
                          <input type="hidden" name="id" value={counter.slug} />
                          <Button type="submit" variant="ghost" size="sm" className="h-7">
                            Clone
                          </Button>
                        </form>
                        <DeleteCounter id={counter.slug} name={counter.name} action={removeCounter} />
                        <Button variant="ghost" size="sm" className="h-7" render={<Link href={counter.path} target="_blank" rel="noreferrer" />}>
                          <ExternalLink data-icon="inline-start" />
                          Open
                        </Button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <p className="text-muted-foreground">
              Showing {from}–{to} of {visible.length}
            </p>
            <div className="flex items-center gap-2">
              <Button type="button" variant="outline" size="sm" disabled={safePage <= 1} onClick={() => setPage((value) => Math.max(1, value - 1))}>
                Previous
              </Button>
              <p className="tabular-nums text-muted-foreground">
                Page {safePage} of {pageCount}
              </p>
              <Button type="button" variant="outline" size="sm" disabled={safePage >= pageCount} onClick={() => setPage((value) => Math.min(pageCount, value + 1))}>
                Next
              </Button>
            </div>
          </div>
        </>
      )}
    </div>
  )
}
