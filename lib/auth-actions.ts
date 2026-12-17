"use server"

import { redirect } from "next/navigation"
import { sendConfirmation, sendPasswordReset } from "@/lib/email"
import { clearSessionCookie, currentSession, setSessionCookie } from "@/lib/session"
import {
  findUserByEmail,
  hashPassword,
  insertUser,
  isUniqueEmail,
  issueToken,
  refreshVerification,
  resetPasswordWithToken,
  storeResetToken,
  updateUnverifiedUser,
  verifyPassword,
} from "@/lib/users"

export type AuthState = { error?: string; sent?: boolean } | null

function cleanEmail(value: FormDataEntryValue | null) {
  const email = String(value || "").trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) return null
  return email
}

function safeNext(value: FormDataEntryValue | null) {
  const next = String(value || "")
  if (next.startsWith("/") && !next.startsWith("//")) return next
  return "/dashboard"
}

export async function signUp(_state: AuthState, formData: FormData): Promise<AuthState> {
  const email = cleanEmail(formData.get("email"))
  const password = String(formData.get("password") || "")
  if (!email) return { error: "Enter a valid email address." }
  if (password.length < 8) return { error: "Use at least 8 characters for the password." }
  const name = email.split("@")[0].slice(0, 80)
  const existing = await findUserByEmail(email)
  if (existing?.email_verified_at) return { error: "An account with this email already exists. Log in." }
  const issued = issueToken()
  const passwordHash = await hashPassword(password)
  if (existing) {
    await updateUnverifiedUser(existing.id, passwordHash, name, issued.hash, issued.expires)
  } else {
    try {
      await insertUser(email, passwordHash, name, issued.hash, issued.expires)
    } catch (error) {
      if (isUniqueEmail(error)) return { error: "An account with this email already exists. Log in." }
      throw error
    }
  }
  const mailError = await sendConfirmation(email, issued.token)
  if (mailError) return { error: mailError }
  return { sent: true }
}

export async function logIn(_state: AuthState, formData: FormData): Promise<AuthState> {
  const email = cleanEmail(formData.get("email"))
  const password = String(formData.get("password") || "")
  if (!email || !password) return { error: "Enter your email and password." }
  const user = await findUserByEmail(email)
  if (!user || !(await verifyPassword(password, user.password_hash))) return { error: "Email or password is wrong." }
  if (!user.email_verified_at) {
    const issued = issueToken()
    await refreshVerification(user.id, issued.hash, issued.expires)
    const mailError = await sendConfirmation(email, issued.token)
    if (mailError) return { error: mailError }
    return { error: "Confirm your email first. We sent a new link." }
  }
  await setSessionCookie({ id: user.id, email: user.email, name: user.name })
  redirect(safeNext(formData.get("next")))
}

export async function logOut() {
  await clearSessionCookie()
  redirect("/")
}

const RESET_MS = 2 * 60 * 60 * 1000

export async function requestPasswordReset(_state: AuthState, formData: FormData): Promise<AuthState> {
  const session = await currentSession()
  const email = cleanEmail(session ? session.email : formData.get("email"))
  if (!email) return { error: "Enter a valid email address." }
  const user = await findUserByEmail(email)
  if (user?.email_verified_at) {
    const issued = issueToken(RESET_MS)
    await storeResetToken(user.id, issued.hash, issued.expires)
    const mailError = await sendPasswordReset(email, issued.token)
    if (mailError) return { error: mailError }
  }
  return { sent: true }
}

export async function resetPassword(_state: AuthState, formData: FormData): Promise<AuthState> {
  const token = String(formData.get("token") || "")
  const password = String(formData.get("password") || "")
  if (password.length < 8) return { error: "Use at least 8 characters for the password." }
  const passwordHash = await hashPassword(password)
  const ok = await resetPasswordWithToken(token, passwordHash)
  if (!ok) return { error: "This reset link is invalid or expired." }
  redirect("/accounts/login")
}
