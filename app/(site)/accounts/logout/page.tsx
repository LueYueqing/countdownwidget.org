import { Suspense } from "react"
import { LogoutClient } from "@/components/logout-client"

export const metadata = { title: "Log out" }

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Signing out.</p>}>
      <LogoutClient />
    </Suspense>
  )
}
