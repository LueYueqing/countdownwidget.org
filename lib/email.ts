const SITE = "https://countdownwidget.org"

export async function sendConfirmation(email: string, token: string) {
  const key = process.env.RESEND_API_KEY
  if (!key) return "Add RESEND_API_KEY before a confirmation email can be sent."
  const from = process.env.RESEND_FROM || "Countdown Widget <hello@countdownwidget.org>"
  const link = `${SITE}/accounts/verify?token=${encodeURIComponent(token)}`
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from,
      to: [email],
      subject: "Confirm your Countdown Widget account",
      html: `<p>Confirm your Countdown Widget account.</p><p><a href="${link}">Confirm email</a></p><p>This link expires in 48 hours. If you did not sign up, you can ignore this email.</p>`,
    }),
  })
  if (response.ok) return null
  const body = await response.text()
  return body.slice(0, 180) || "The confirmation email could not be sent."
}
