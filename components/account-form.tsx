"use client"

import { useActionState } from "react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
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

  return (
    <div className="mx-auto w-full max-w-md px-6 py-8">
      <Card>
        <CardContent>
          <form action={formAction}>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>{mode === "signup" ? "Sign up" : "Log in"}</FieldLegend>
                <FieldDescription>
                  {mode === "signup"
                    ? "Create an account with your email. We send a confirmation link, and the account is ready after you open it."
                    : "Log in with the email and password you confirmed."}
                </FieldDescription>
                <FieldGroup>
                  {mode === "login" ? <input type="hidden" name="next" value={next} /> : null}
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
                      autoComplete={mode === "signup" ? "new-password" : "current-password"}
                      minLength={mode === "signup" ? 8 : undefined}
                      required
                      aria-invalid={state?.error ? true : undefined}
                    />
                    {mode === "signup" ? (
                      <FieldDescription>At least 8 characters.</FieldDescription>
                    ) : (
                      <FieldDescription>
                        <Link href="/accounts/password/forgot">Forgot password?</Link>
                      </FieldDescription>
                    )}
                    {state?.error ? <FieldError>{state.error}</FieldError> : null}
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Field orientation="horizontal">
                <Button type="submit" disabled={pending}>
                  {mode === "signup" ? "Create account" : "Log in"}
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
