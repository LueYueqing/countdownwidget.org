import { Suspense } from "react"
import { EmbedFit } from "@/components/embed-fit"
import { LiveClock } from "@/components/live-clock"
import { SavedTimer } from "@/components/saved-timer"
import { cachedTimer } from "@/lib/cached-timer"

export const metadata = {
  title: "Embed",
  robots: { index: false, follow: false },
}

export default function Page({ params }: { params: Promise<{ id: string }> }) {
  return (
    <Suspense fallback={null}>
      <EmbedTimer params={params} />
    </Suspense>
  )
}

async function EmbedTimer({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const timer = await cachedTimer(id)
  if (!timer) {
    return (
      <EmbedFit>
        <LiveClock />
      </EmbedFit>
    )
  }
  return (
    <EmbedFit>
      <SavedTimer config={timer.config} publicId={timer.publicId} preview attribution={!timer.lifetime} />
    </EmbedFit>
  )
}
