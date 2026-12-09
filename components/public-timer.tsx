import { notFound } from "next/navigation"
import { SavedTimer } from "@/components/saved-timer"
import { findTimer } from "@/lib/counters"
import type { BuilderKind } from "@/lib/widget"

export async function PublicTimer({
  kind,
  params,
}: {
  kind: BuilderKind
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  const timer = await findTimer(id)
  if (!timer || timer.kind !== kind) notFound()
  return (
    <div className="flex min-h-[70vh] w-full items-center px-6 py-10">
      <div className="h-[70vh] w-full">
        <SavedTimer config={timer.config} preview />
      </div>
    </div>
  )
}
