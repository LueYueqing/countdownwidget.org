"use client"

import { useActionState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader } from "@/components/ui/card"
import {
  Field,
  FieldDescription,
  FieldError,
  FieldGroup,
  FieldLabel,
  FieldLegend,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { logIn, signUp, type AuthState } from "@/lib/auth-actions"

export function AccountForm({ mode, next = "" }: { mode: "login" | "signup"; next?: string }) {
  const action = mode === "signup" ? signUp : logIn
  const [state, formAction, pending] = useActionState(action, null as AuthState)

  if (state?.sent) {
    return (
      <div className="mx-auto w-full max-w-md px-6 py-8">
        <Card>
          <CardContent>
            <FieldSet>
              <FieldLegend>Check your email</FieldLegend>
              <FieldDescription>
                We sent a confirmation link. Open it to finish creating the account, then log in.
              </FieldDescription>
            </FieldSet>
          </CardContent>
        </Card>
      </div>
    )
  }

  if (mode === "login") {
    return (
      <div className="mx-auto flex min-h-[calc(100svh-8rem)] w-full items-center justify-center px-6 py-10">
        <Card className="w-full max-w-sm shadow-sm [--card-spacing:--spacing(6)]">
          <CardHeader>
            <h1 className="text-xl font-semibold tracking-tight">Login to your account</h1>
            <CardDescription>Enter your email below to login to your account</CardDescription>
          </CardHeader>
          <CardContent>
            <form action={formAction}>
              <input type="hidden" name="next" value={next} />
              <FieldGroup>
                <Field>
                  <FieldLabel htmlFor="email">Email</FieldLabel>
                  <Input id="email" className="h-9" type="email" name="email" placeholder="m@example.com" autoComplete="email" required />
                </Field>
                <Field data-invalid={state?.error ? true : undefined}>
                  <div className="flex items-center">
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Link href="/accounts/password/forgot" className="ml-auto inline-block text-sm underline-offset-4 hover:underline">
                      Forgot your password?
                    </Link>
                  </div>
                  <Input
                    id="password"
                    className="h-9"
                    type="password"
                    name="password"
                    autoComplete="current-password"
                    required
                    aria-invalid={state?.error ? true : undefined}
                  />
                  {state?.error ? <FieldError>{state.error}</FieldError> : null}
                </Field>
                <Field>
                  <Button type="submit" className="h-9" disabled={pending}>
                    {pending ? "Logging in..." : "Login"}
                  </Button>
                </Field>
                <FieldDescription className="text-center">
                  Don&apos;t have an account? <Link href="/accounts/signup">Sign up</Link>
                </FieldDescription>
              </FieldGroup>
            </form>
          </CardContent>
        </Card>
      </div>
    )
  }

  return (
    <div className="mx-auto w-full max-w-md px-6 py-8">
      <Card>
        <CardContent>
          <form action={formAction}>
            <FieldGroup>
              <FieldSet>
                <h1 className="mb-1.5 text-base font-medium">Sign up</h1>
                <FieldDescription>
                  Create an account with your email. We send a confirmation link, and the account is ready after you open it.
                </FieldDescription>
                <FieldGroup>
                  <Field>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input id="email" type="email" name="email" autoComplete="email" required />
                  </Field>
                  <Field data-invalid={state?.error ? true : undefined}>
                    <FieldLabel htmlFor="password">Password</FieldLabel>
                    <Input
                      id="password"
                      type="password"
                      name="password"
                      autoComplete="new-password"
                      minLength={8}
                      required
                      aria-invalid={state?.error ? true : undefined}
                    />
                    <FieldDescription>At least 8 characters.</FieldDescription>
                    {state?.error ? <FieldError>{state.error}</FieldError> : null}
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Field orientation="horizontal">
                <Button type="submit" disabled={pending}>
                  Create account
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
