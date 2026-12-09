export const metadata = { title: "Privacy" }

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-2xl space-y-4 px-6 py-8 text-sm leading-6 text-muted-foreground">
      <h1 className="text-2xl font-semibold tracking-tight text-foreground">Privacy</h1>
      <p>A countdown is described by its link. The date, title, colors, and time zone are in the address, not in an account database.</p>
      <p>If you log in, the email, display name, and saved counters stay in local storage on this browser. They are not sent to a server. There is no password to store.</p>
      <p>The site does not run ads and does not set a tracking cookie. A theme choice, light or dark, is also saved in this browser.</p>
    </article>
  )
}
