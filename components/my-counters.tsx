"use client"

import { use, useEffect, useState } from "react"
import Link from "next/link"
import { browser } from "react-dom"
import { Button } from "@/components/ui/button"
import { deleteCounter, readCounters, readSession, type SavedCounter } from "@/lib/account"

export function MyCounters() {
  use(browser("Saved counters are stored in this browser."))
  const [session, setSession] = useState(() => readSession())
  const [counters, setCounters] = useState<SavedCounter[]>(() => readCounters())

  useEffect(() => {
    const sync = () => {
      setSession(readSession())
      setCounters(readCounters())
    }
    window.addEventListener("cw-session", sync)
    return () => window.removeEventListener("cw-session", sync)
  }, [])

  if (!session) {
    return (
      <div className="mx-auto w-full max-w-xl px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">My counters</h1>
        <p className="mt-3 text-sm leading-6 text-muted-foreground">Log in on this browser to see counters you saved here.</p>
        <Button className="mt-4 rounded-full" render={<Link href="/accounts/login?next=/my" />}>
          Log in
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-2xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">My counters</h1>
      <p className="mt-2 text-sm text-muted-foreground">Saved for {session.email} in this browser only.</p>
      {counters.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No counters yet. Open a tool, then choose Save to my counters.</p>
      ) : (
        <ul className="mt-6 divide-y">
          {counters.map((counter) => (
            <li key={counter.id} className="flex flex-wrap items-center justify-between gap-3 py-3">
              <div>
                <Link href={counter.href} className="font-medium hover:underline">
                  {counter.name}
                </Link>
                <p className="text-xs text-muted-foreground">{counter.kind}</p>
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={() => {
                  deleteCounter(counter.id)
                  setCounters(readCounters())
                }}
              >
                Delete
              </Button>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}
