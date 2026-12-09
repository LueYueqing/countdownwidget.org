import { ToolBuilder } from "@/components/tool-builder"
import { currentSession } from "@/lib/session"
import type { BuilderKind } from "@/lib/widget"

export async function SignedToolBuilder({ kind }: { kind: BuilderKind }) {
  const session = await currentSession()
  return <ToolBuilder kind={kind} loggedIn={session !== null} />
}
