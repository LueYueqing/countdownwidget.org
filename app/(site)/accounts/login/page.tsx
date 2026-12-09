import { Suspense } from "react"
import { AccountForm } from "@/components/account-form"

export const metadata = { title: "Log in" }

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading the login form.</p>}>
      <AccountForm mode="login" />
    </Suspense>
  )
}
