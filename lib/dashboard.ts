import { redirect } from "next/navigation"
import { currentSession } from "@/lib/session"

export async function requireUser(next = "/dashboard") {
  const session = await currentSession()
  if (!session) redirect(`/accounts/login?next=${encodeURIComponent(next)}`)
  return session
}
