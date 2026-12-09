import { notFound, redirect } from "next/navigation"
import { SavedTimer } from "@/components/saved-timer"
import { findTimer } from "@/lib/counters"
import { timerPath, timerSlug, type BuilderKind } from "@/lib/widget"

export async function timerMetadata(kind: BuilderKind, id: string) {
  const timer = await findTimer(id)
  const title = timer && timer.kind === kind ? timer.name : "Countdown"
  return { title, robots: { index: false, follow: false } }
}

export async function PublicTimer({ kind, id, slug }: { kind: BuilderKind; id: string; slug: string }) {
  const timer = await findTimer(id)
  if (!timer || timer.kind !== kind) notFound()
  const path = timerPath(timer.kind, timer.publicId, timer.name)
  if (slug !== timerSlug(timer.name)) redirect(path)
  return (
    <div className="flex min-h-[70vh] w-full items-center px-6 py-10">
      <div className="h-[70vh] w-full">
        <SavedTimer config={timer.config} preview />
      </div>
    </div>
  )
}
