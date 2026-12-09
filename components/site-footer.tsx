import Link from "next/link"

const tools = [
  ["Countdown", "/"],
  ["Count up", "/countup"],
  ["Clock", "/clock"],
  ["Ticker", "/ticker"],
  ["Stopwatch", "/stopwatch"],
  ["Timer", "/timer"],
]

const info = [
  ["Help", "/info/help"],
  ["Contact", "/info/contact"],
  ["API", "/api"],
  ["Terms", "/info/tos"],
  ["Privacy", "/info/privacy"],
  ["Accessibility", "/info/accessibility"],
]

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <div className="mx-auto grid w-full max-w-6xl gap-8 px-4 py-10 sm:grid-cols-2">
        <div>
          <p className="text-sm font-medium text-foreground">Tools</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {tools.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-foreground">
                  {label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-medium text-foreground">Site</p>
          <ul className="mt-3 space-y-2 text-sm text-muted-foreground">
            {info.map(([label, href]) => (
              <li key={href}>
                <Link href={href} className="hover:text-foreground">
                  {label}
                </Link>
              </li>
            ))}
            <li>
              <Link href="/pricing" className="hover:text-foreground">
                Pricing
              </Link>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  )
}
