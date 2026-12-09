import { Suspense } from "react"
import { MyCounters } from "@/components/my-counters"
import { currentSession } from "@/lib/session"

export const metadata = { title: "My counters" }

export default function Page() {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-muted-foreground">Loading counters saved in this browser.</p>}>
      <Gate />
    </Suspense>
  )
}

async function Gate() {
  const session = await currentSession()
  return <MyCounters session={session} />
}
