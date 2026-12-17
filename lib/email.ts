const SITE = "https://countdownwidget.org"
const DEFAULT_FROM = "Countdown Widget <hello@countdownwidget.org>"

export type EmailConfigStatus = {
  provider: "Resend"
  site: string
  from: string
  fromIsDefault: boolean
  apiKeySet: boolean
  apiKeyHint: string
  ready: boolean
}

function maskSecret(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return ""
  if (trimmed.length <= 8) return "••••"
  return `${trimmed.slice(0, 4)}…${trimmed.slice(-4)}`
}

export function emailConfigStatus(): EmailConfigStatus {
  const key = (process.env.RESEND_API_KEY || "").trim()
  const configuredFrom = (process.env.RESEND_FROM || "").trim()
  const from = configuredFrom || DEFAULT_FROM
  return {
    provider: "Resend",
    site: SITE,
    from,
    fromIsDefault: !configuredFrom,
    apiKeySet: Boolean(key),
    apiKeyHint: key ? maskSecret(key) : "未配置",
    ready: Boolean(key),
  }
}

async function send(email: string, subject: string, html: string) {
  const key = process.env.RESEND_API_KEY
  if (!key) return "Add RESEND_API_KEY before email can be sent."
  const from = process.env.RESEND_FROM || DEFAULT_FROM
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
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
