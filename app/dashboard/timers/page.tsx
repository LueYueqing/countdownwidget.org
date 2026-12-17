import { Suspense } from "react"
import Link from "next/link"
import { CounterList } from "@/components/counter-list"
import { Button } from "@/components/ui/button"
import { listTimers } from "@/lib/counters"
import { requireUser } from "@/lib/dashboard"

export const metadata = { title: "My counters" }

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading your timers.</p>}>
      <Timers />
    </Suspense>
  )
}

async function Timers() {
  const session = await requireUser("/dashboard/timers")
  const counters = await listTimers(session.id)
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">My counters</h1>
          <p className="mt-1 max-w-2xl text-sm leading-6 text-muted-foreground">
            Timers saved while you were logged in as {session.email}. Saving updates embeds that already use the code. Deleting a timer does not list the outside pages that embedded it.
          </p>
        </div>
        <Button render={<Link href="/" />}>Make a countdown</Button>
      </div>
      {counters.length === 0 ? (
        <p className="text-sm text-muted-foreground">No timers yet. Open a tool and choose Make countdown.</p>
      ) : (
        <CounterList counters={counters} />
      )}
    </div>
  )
}
