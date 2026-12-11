import { Suspense } from "react"
import { MyCounters } from "@/components/my-counters"
import { listTimers } from "@/lib/counters"
import { currentSession } from "@/lib/session"

export const metadata = { title: "My counters" }

export default function Page() {
  return (
    <Suspense fallback={<p className="px-4 py-6 text-sm text-muted-foreground sm:px-6 sm:py-8">Loading your timers.</p>}>
      <Gate />
    </Suspense>
  )
}

async function Gate() {
  const session = await currentSession()
  const counters = session ? await listTimers(session.id) : []
  return <MyCounters session={session} counters={counters} />
}
