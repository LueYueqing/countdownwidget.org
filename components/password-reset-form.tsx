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
import { requestPasswordReset, resetPassword, type AuthState } from "@/lib/auth-actions"

export function ForgotPasswordForm({ email, embedded }: { email?: string; embedded?: boolean }) {
  const [state, formAction, pending] = useActionState(requestPasswordReset, null as AuthState)
  const locked = Boolean(email)
  const shell = embedded ? "w-full" : "mx-auto w-full max-w-md px-6 py-8"
  if (state?.sent) {
    return (
      <div className={shell}>
        <Card>
          <CardContent>
            <FieldSet>
              <FieldLegend>Check your email</FieldLegend>
              <FieldDescription>
                {locked ? (
                  <>
                    We sent a link to {email} so you can choose a new password. The link expires in 2 hours.{" "}
                    <Link href="/dashboard/timers">Back to my counters</Link>
                  </>
                ) : (
                  <>
                    If an account uses that email, we sent a link to choose a new password. The link expires in 2 hours.{" "}
                    <Link href="/accounts/login">Back to log in</Link>
                  </>
                )}
              </FieldDescription>
            </FieldSet>
          </CardContent>
        </Card>
      </div>
    )
  }
  return (
    <div className={shell}>
      <Card>
        <CardContent>
          <form action={formAction}>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Forgot password</FieldLegend>
                <FieldDescription>
                  {locked
                    ? "We will send a link to the email on this account."
                    : "Enter the email you confirmed. We will send a link to set a new password."}
                </FieldDescription>
                <FieldGroup>
                  <Field data-invalid={state?.error ? true : undefined}>
                    <FieldLabel htmlFor="email">Email</FieldLabel>
                    <Input
                      id="email"
                      type="email"
                      name="email"
                      autoComplete="email"
                      required
                      defaultValue={email}
                      readOnly={locked}
                      aria-readonly={locked || undefined}
                      className={locked ? "bg-muted" : undefined}
                      aria-invalid={state?.error ? true : undefined}
                    />
                    {state?.error ? <FieldError>{state.error}</FieldError> : null}
                  </Field>
                </FieldGroup>
              </FieldSet>
              <Field orientation="horizontal">
                <Button type="submit" disabled={pending}>
                  Send reset link
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}

export function ResetPasswordForm({ token }: { token: string }) {
  const [state, formAction, pending] = useActionState(resetPassword, null as AuthState)
  return (
    <div className="mx-auto w-full max-w-md px-6 py-8">
      <Card>
        <CardContent>
          <form action={formAction}>
            <FieldGroup>
              <FieldSet>
                <FieldLegend>Choose a new password</FieldLegend>
                <FieldDescription>Use at least 8 characters. Then log in with this password.</FieldDescription>
                <FieldGroup>
                  <input type="hidden" name="token" value={token} />
                  <Field data-invalid={state?.error ? true : undefined}>
                    <FieldLabel htmlFor="password">New password</FieldLabel>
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
                  Save password
                </Button>
              </Field>
            </FieldGroup>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
