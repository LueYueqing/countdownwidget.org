import { currentSession } from "@/lib/session"
import { SiteHeader } from "@/components/site-header"

export async function SiteHeaderSession() {
  const session = await currentSession()
  return <SiteHeader session={session} />
}
