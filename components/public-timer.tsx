import { notFound } from "next/navigation"
import { PublicTimerBar } from "@/components/public-timer-bar"
import { SavedTimer } from "@/components/saved-timer"
import { cachedTimer } from "@/lib/cached-timer"
import { timerPath, type BuilderKind } from "@/lib/widget"

export async function PublicTimer({
  kind,
  params,
}: {
  kind: BuilderKind
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const timer = await cachedTimer(id)
  if (!timer || timer.kind !== kind) notFound()
  return (
    <div className="flex min-h-svh w-full flex-1 flex-col">
      <div className="flex min-h-0 w-full flex-1 flex-col justify-center">
        <SavedTimer config={timer.config} publicId={timer.publicId} preview attribution={false} />
      </div>
      <PublicTimerBar kind={timer.kind} publicId={timer.publicId} path={timerPath(timer.kind, timer.publicId)} config={timer.config} />
    </div>
  )
}
