"use client"

import { useActionState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { logIn, signUp, type AuthState } from "@/lib/auth-actions"

export function AccountForm({ mode, next = "" }: { mode: "login" | "signup"; next?: string }) {
  const action = mode === "signup" ? signUp : logIn
  const [state, formAction, pending] = useActionState(action, null as AuthState)

  if (state?.sent) {
    return (
      <div className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
        <h1 className="text-2xl font-semibold tracking-tight">Check your email</h1>
        <p className="text-sm leading-6 text-muted-foreground">
          We sent a confirmation link. Open it to finish creating the account, then log in.
        </p>
      </div>
    )
  }

  return (
    <form action={formAction} className="mx-auto grid w-full max-w-md gap-4 px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">{mode === "signup" ? "Sign up" : "Log in"}</h1>
      <p className="text-sm leading-6 text-muted-foreground">
        {mode === "signup"
          ? "Create an account with your email. We send a confirmation link, and the account is ready after you open it."
          : "Log in with the email and password you confirmed."}
      </p>
      {mode === "login" ? <input type="hidden" name="next" value={next} /> : null}
      <label className="grid gap-1.5 text-sm font-medium">
        Email
        <Input className="border-transparent bg-muted" type="email" name="email" autoComplete="email" required />
      </label>
      {mode === "signup" ? (
        <label className="grid gap-1.5 text-sm font-medium">
          Display name
          <Input className="border-transparent bg-muted" name="name" autoComplete="nickname" />
        </label>
      ) : null}
      <label className="grid gap-1.5 text-sm font-medium">
        Password
        <Input
          className="border-transparent bg-muted"
          type="password"
          name="password"
          autoComplete={mode === "signup" ? "new-password" : "current-password"}
          minLength={mode === "signup" ? 8 : undefined}
          required
        />
      </label>
      {mode === "login" ? (
        <Link href="/accounts/password/forgot" className="text-sm text-muted-foreground underline-offset-4 hover:underline">
          Forgot password?
        </Link>
      ) : null}
      {state?.error ? <p className="text-sm text-destructive">{state.error}</p> : null}
      <Button type="submit" className="rounded-full" disabled={pending}>
        {mode === "signup" ? "Create account" : "Log in"}
      </Button>
    </form>
  )
}
