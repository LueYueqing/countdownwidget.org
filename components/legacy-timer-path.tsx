import { redirect } from "next/navigation"
import { timerPath, type BuilderKind } from "@/lib/widget"

export async function LegacyTimerPath({
  kind,
  params,
}: {
  kind: BuilderKind
  params: Promise<{ id: string }>
}) {
  const { id } = await params
  redirect(timerPath(kind, id))
  return null
}
