"use client"

import { useActionState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { requestPasswordReset, resetPassword, type AuthState } from "@/lib/auth-actions"

export function ForgotPasswordForm() {
  const [state, formAction, pending] = useActionState(requestPasswordReset, null as AuthState)
  if (state?.sent) {
    return (
      <div className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Check your email</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          If an account uses that email, we sent a link to choose a new password. The link expires in 2 hours.
        </p>
        <Link href="/accounts/login" className="text-sm text-foreground underline-offset-4 hover:underline">
          Back to log in
        </Link>
      </div>
    )
  }
  return (
    <form action={formAction} className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Forgot password</h1>
      <p className="text-sm leading-6 text-muted-foreground">
        Enter the email you confirmed. We will send a link to set a new password.
      </p>
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <Input className="border-transparent bg-muted" type="email" name="email" autoComplete="email" required />
      </label>
      {state?.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
      <Button type="submit" className="rounded-full" disabled={pending}>
        Send reset link
      </Button>
    </form>
  )
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(resetPassword, null as AuthState)
  return (
    <form action={formAction} className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">Choose a new password</h1>
      <p className="text-sm leading-6 text-muted-foreground">Use at least 8 characters. Then log in with this password.</p>
      <input type="hidden" name="token" value={token} />
      <label className="grid gap-1.5 text-sm font-medium">
        New password
        <Input className="border-transparent bg-muted" type="password" name="password" autoComplete="new-password" minLength={8} required />
      </label>
      {state?.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
      <Button type="submit" className="rounded-full" disabled={pending}>
        Save password
      </Button>
    </form>
  )
}
