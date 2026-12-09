import { Suspense } from "react"
import { MyCounters } from "@/components/my-counters"

export const metadata = { title: "My counters" }

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading counters saved in this browser.</p>}>
      <MyCounters />
    </Suspense>
  )
}
