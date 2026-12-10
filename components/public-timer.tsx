import { notFound, redirect } from "next/navigation"
import { LiveClock } from "@/components/live-clock"
import { PublicTimerBar } from "@/components/public-timer-bar"
import { SavedTimer } from "@/components/saved-timer"
import { cachedTimer } from "@/lib/cached-timer"
import { userOwnsTimer } from "@/lib/counters"
import { currentSession } from "@/lib/session"
import { fixedMoment } from "@/lib/time"
import { timerPath, type BuilderKind, type WidgetConfig } from "@/lib/widget"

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
        <MomentNote config={timer.config} />
      </div>
      <PublicTimerBar kind={timer.kind} slug={timer.slug} path={timerPath(timer.kind, timer.slug)} canEdit={canEdit} />
    </div>
  )
}

function MomentNote({ config }: { config: WidgetConfig }) {
  if (config.kind !== "countdown" && config.kind !== "countup") return null
  const moment = fixedMoment(config.date, config.time, config.timezone)
  const sentence = config.kind === "countdown" ? "Everyone reaches zero at this moment." : "Everyone counts from this same moment."
  return (
    <p className="px-4 pb-3 text-center text-xs text-neutral-500">
      {moment.label}. {sentence}
    </p>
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
