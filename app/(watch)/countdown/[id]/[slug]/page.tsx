import { Suspense } from "react"
import { LegacyTimerPath } from "@/components/legacy-timer-path"

export default function Page({ params }: { params: Promise<{ id: string; slug: string }> }) {
  return (
    <Suspense>
      <LegacyTimerPath kind="countdown" params={params} />
    </Suspense>
  )
}
