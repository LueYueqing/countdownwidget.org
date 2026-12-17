import { Suspense } from "react"
import Link from "next/link"
import { ForgotPasswordForm } from "@/components/password-reset-form"
import { requireUser } from "@/lib/dashboard"

export const metadata = { title: "Password" }

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading.</p>}>
      <Password />
    </Suspense>
  )
}

async function Password() {
  const session = await requireUser("/dashboard/password")
  return (
    <div className="grid max-w-lg gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Password</h1>
        <p className="mt-1 text-sm leading-6 text-muted-foreground">
          Passwords are stored as a hash. Request a reset link for {session.email}. After you open the email, you can choose a new password.
        </p>
      </div>
      <ForgotPasswordForm email={session.email} embedded />
      <p className="text-sm text-muted-foreground">
        Prefer the public reset page?{" "}
        <Link href="/accounts/password/forgot" className="text-foreground underline underline-offset-4">
          Open forgot password
        </Link>
        .
      </p>
    </div>
  )
}
