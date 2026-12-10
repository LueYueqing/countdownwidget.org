import { Suspense } from "react"
import { ForgotPasswordForm } from "@/components/password-reset-form"
import { currentSession } from "@/lib/session"

export const metadata = { title: "Forgot password" }

export default function Page() {
  return (
    <Suspense fallback={<p className="mx-auto w-full max-w-md px-6 py-8 text-sm text-muted-foreground">Loading.</p>}>
      <ForgotGate />
    </Suspense>
  )
}

async function ForgotGate() {
  const session = await currentSession()
  return <ForgotPasswordForm email={session?.email} />
}
