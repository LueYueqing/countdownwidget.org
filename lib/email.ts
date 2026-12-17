import { getMailAdminSettings, getMailRuntimeSettings } from "@/lib/system-config"

const SITE = "https://countdownwidget.org"

export type EmailConfigStatus = {
  provider: "Resend"
  site: string
  from: string
  fromSource: "db" | "env" | "default"
  apiKeySet: boolean
  apiKeyHint: string
  apiKeySource: "db" | "env" | "empty"
  ready: boolean
}

export async function emailConfigStatus(): Promise<EmailConfigStatus> {
  const mail = await getMailAdminSettings()
  return {
    provider: "Resend",
    site: SITE,
    from: mail.from,
    fromSource: mail.fromSource,
    apiKeySet: mail.apiKeySet,
    apiKeyHint: mail.apiKeyHint,
    apiKeySource: mail.apiKeySource,
    ready: mail.ready,
  }
}

async function send(email: string, subject: string, html: string) {
  const { apiKey, from } = await getMailRuntimeSettings()
  if (!apiKey) return "Add RESEND_API_KEY in admin settings or environment variables before email can be sent."
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ from, to: [email], subject, html }),
  })
  if (response.ok) return null
  const body = await response.text()
  return body.slice(0, 180) || "The email could not be sent."
}

export async function sendConfirmation(email: string, token: string) {
  const link = `${SITE}/accounts/verify?token=${encodeURIComponent(token)}`
  return send(
    email,
    "Confirm your Countdown Widget account",
    `<p>Confirm your Countdown Widget account.</p><p><a href="${link}">Confirm email</a></p><p>This link expires in 48 hours. If you did not sign up, you can ignore this email.</p>`,
  )
}

export async function sendPasswordReset(email: string, token: string) {
  const link = `${SITE}/accounts/password/reset?token=${encodeURIComponent(token)}`
  return send(
    email,
    "Reset your Countdown Widget password",
    `<p>Choose a new password for your Countdown Widget account.</p><p><a href="${link}">Reset password</a></p><p>This link expires in 2 hours. If you did not ask for this, you can ignore this email.</p>`,
  )
}

export async function sendAdminTestMail(to: string) {
  const email = to.trim().toLowerCase()
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || email.length > 254) {
    return "请填写有效的收件邮箱。"
  }
  return send(
    email,
    "Countdown Widget mail test",
    `<p>This is a test email from the Countdown Widget admin settings.</p><p>If you received it, Resend is working with the current From address.</p>`,
  )
}
