export const metadata = { title: "Privacy" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl space-y-4 px-6 py-8 text-sm leading-6 text-muted-foreground">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Privacy</h1>
      <p>A countdown is described by its link. The date, title, colors, and time zone are in the address.</p>
      <p>An account stores your email, display name, and a hash of your password. Sign-up sends a confirmation email through Resend. After you log in, the browser keeps a session cookie. Counters you save from a tool still stay in this browser.</p>
      <p>The site does not run ads. A theme choice, light or dark, is also saved in this browser.</p>
    </article>
  )
}
