import { Suspense } from "react"
import { AccountForm } from "@/components/account-form"

export const metadata = { title: "Sign up" }

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading the sign-up form.</p>}>
      <AccountForm mode="signup" />
    </Suspense>
  )
}
