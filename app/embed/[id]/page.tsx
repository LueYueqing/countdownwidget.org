import { Suspense } from "react"
import { notFound } from "next/navigation"
import { EmbedFit } from "@/components/embed-fit"
import { SavedTimer } from "@/components/saved-timer"
import { timerOwnerHasLifetime } from "@/lib/billing"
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
  if (!timer) notFound()
  const lifetime = await timerOwnerHasLifetime(timer.publicId)
  return (
    <EmbedFit>
      <SavedTimer config={timer.config} publicId={timer.publicId} preview attribution={!lifetime} />
    </EmbedFit>
  )
}
