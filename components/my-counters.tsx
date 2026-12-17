import Link from "next/link"
import { CounterList } from "@/components/counter-list"
import { Button } from "@/components/ui/button"
import type { MadeTimer } from "@/lib/counters"

export function MyCounters({ session, counters }: { session: { email: string } | null; counters: MadeTimer[] }) {
  if (!session) {
    return (
      <div className="mx-auto w-full max-w-xl px-4 py-6 sm:px-6 sm:py-8">
        <h1 className="text-2xl font-semibold tracking-tight">My counters</h1>
        <p className="mt-3 text-sm leading-6 break-words text-muted-foreground">Log in to manage timers saved on your account. Visitors can still open a public timer without an account. A timer saved while logged out is not listed here.</p>
        <Button className="mt-4 w-full sm:w-auto" render={<Link href="/accounts/login?next=/dashboard/timers" />}>
          Log in
        </Button>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-6xl px-4 py-6 sm:px-6 sm:py-8">
      <h1 className="text-2xl font-semibold tracking-tight">My counters</h1>
      <p className="mt-2 text-sm leading-6 break-words text-muted-foreground">Timers saved while you were logged in as {session.email}. Log in on another device to see the same list. A visitor can open a public timer without an account. A timer saved while logged out is not listed here and cannot be edited later.</p>
      <p className="mt-2 text-sm leading-6 text-muted-foreground">Saving updates timers that are already embedded. The script on those sites does not need to be replaced. Deleting a timer does not list the outside pages that embedded it.</p>
      {counters.length === 0 ? (
        <p className="mt-6 text-sm text-muted-foreground">No timers yet. Open a tool and choose Make countdown.</p>
      ) : (
        <CounterList counters={counters} />
      )}
    </div>
  )
}
