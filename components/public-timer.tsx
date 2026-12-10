import { notFound, redirect } from "next/navigation"
import { LiveClock } from "@/components/live-clock"
import { PublicTimerBar } from "@/components/public-timer-bar"
import { SavedTimer } from "@/components/saved-timer"
import { cachedTimer } from "@/lib/cached-timer"
import { userOwnsTimer } from "@/lib/counters"
import { currentSession } from "@/lib/session"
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
  if (!timer) return <MissingTimer />
  if (timer.kind !== kind) notFound()
  if (id !== timer.slug) redirect(timerPath(timer.kind, timer.slug))
  const session = await currentSession()
  const canEdit = session ? await userOwnsTimer(timer.slug, session.id) : false
  return (
    <div className="flex min-h-svh w-full flex-1 flex-col">
      <div className="flex min-h-0 w-full flex-1 flex-col justify-center">
        <SavedTimer config={timer.config} slug={timer.slug} preview attribution={false} />
      </div>
      <PublicTimerBar kind={timer.kind} slug={timer.slug} path={timerPath(timer.kind, timer.slug)} canEdit={canEdit} />
    </div>
  )
}

function MissingTimer() {
  return (
    <div className="flex min-h-svh w-full flex-1 flex-col">
      <div className="flex min-h-0 w-full flex-1 flex-col items-center justify-center px-6">
        <LiveClock />
      </div>
    </div>
  )
}
