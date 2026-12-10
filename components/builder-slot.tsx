import { redirect } from "next/navigation"
import { ToolBuilder } from "@/components/tool-builder"
import { userHasLifetime } from "@/lib/billing"
import { findTimer } from "@/lib/counters"
import { currentSession } from "@/lib/session"
import { toolPath, type BuilderKind } from "@/lib/widget"

export async function BuilderSlot({
  kind,
  searchParams,
}: {
  kind: BuilderKind
  searchParams: Promise<{ edit?: string | string[] }>
}) {
  const params = await searchParams
  const edit = Array.isArray(params.edit) ? params.edit[0] : params.edit
  const session = await currentSession()
  if (edit && !session) redirect("/")
  const timer = edit && session ? await findTimer(edit, session.id) : null
  if (edit && !timer) redirect("/")
  if (timer && timer.kind === kind && edit !== timer.slug) redirect(`${toolPath(kind)}?edit=${timer.slug}`)
  const loaded = timer && timer.kind === kind ? timer : null
  const lifetime = session ? await userHasLifetime(session.id) : false
  const initial = loaded ? { ...loaded.config, name: loaded.name || loaded.config.name } : null
  return <ToolBuilder key={`${kind}:${loaded?.slug ?? "new"}`} kind={kind} initial={initial} editId={loaded?.slug ?? null} lifetime={lifetime} />
}
