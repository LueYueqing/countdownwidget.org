const SITE = "https://countdownwidget.org"

async function send(email: string, subject: string, html: string) {
  const key = process.env.RESEND_API_KEY
  if (!key) return "Add RESEND_API_KEY before email can be sent."
  const from = process.env.RESEND_FROM || "Countdown Widget <hello@countdownwidget.org>"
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
