import { Suspense } from "react"
import { PublicTimer } from "@/components/public-timer"

export const metadata = { title: "Countdown", robots: { index: false, follow: false } }

export default function Page({ params }: { params: Promise<{ id: string; slug: string }> }) {
  return (
    <Suspense fallback={<p className="px-6 py-8 text-sm text-muted-foreground">Loading the timer.</p>}>
      <PublicTimer kind="countdown" params={params} />
    </Suspense>
  )
}
