import { ToolBuilder } from "@/components/tool-builder"
import { findTimer } from "@/lib/counters"
import type { BuilderKind } from "@/lib/widget"

export async function BuilderSlot({
  kind,
  searchParams,
}: {
  kind: BuilderKind
  searchParams: Promise<{ edit?: string | string[] }>
}) {
  const params = await searchParams
  const edit = Array.isArray(params.edit) ? params.edit[0] : params.edit
  const timer = edit ? await findTimer(edit) : null
  const loaded = timer && timer.kind === kind ? timer : null
  return <ToolBuilder kind={kind} initial={loaded?.config ?? null} editId={loaded?.publicId ?? null} />
}
