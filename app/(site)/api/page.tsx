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
          A timer you make is shared by its number. The embed is a script plus a link with <code className="text-foreground">data-id</code>, and the script loads that timer from <code className="text-foreground">/embed.js</code>. You can also describe a timer directly: a <code className="text-foreground">countdownwidget</code> element carries <code className="text-foreground">data-*</code> attributes, and the script puts an iframe at <code className="text-foreground">/embed</code> with those values. There is no secret key.
        </p>
        <p>Use kind countdown, countup, clock, or ticker. The countdownwidget.org link stays on the embed until the account buys Lifetime. These attributes match the share link.</p>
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
