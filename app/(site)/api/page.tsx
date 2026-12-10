import { apiRows } from "@/lib/content"

export const metadata = {
  title: "API",
  description: "Attributes for the countdown widget script and iframe.",
}

export default function Page() {
  return (
    <article className="mx-auto w-full max-w-3xl px-6 py-8">
      <h1 className="text-2xl font-semibold tracking-tight">API</h1>
      <div className="mt-4 space-y-3 text-sm leading-6 text-muted-foreground">
        <p>
          A timer you make is shared by a letter code. The embed script stores only that code in <code className="text-foreground">data-id</code> and loads <code className="text-foreground">/embed.js</code>. Style, colors, and size come from the saved timer, so updating it on this site changes embeds that already use the script. There is no secret key.
        </p>
        <p>Use kind countdown, countup, clock, or ticker. The countdownwidget.org link stays on the embed until the account buys Lifetime. These attributes match the share link.</p>
        <p>This page is the embed attribute list. It is not a server API for creating, reading, or updating timers, and the site does not send webhooks.</p>
      </div>
      <div className="mt-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-muted-foreground">
            <tr>
              <th className="py-2 pr-4 font-medium">Attribute</th>
              <th className="py-2 font-medium">Meaning</th>
            </tr>
          </thead>
          <tbody>
            {apiRows.map((row) => (
              <tr key={row.name} className="border-t align-top">
                <td className="py-2 pr-4 font-mono text-xs text-foreground">{row.name}</td>
                <td className="py-2 text-muted-foreground">{row.meaning}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </article>
  )
}
