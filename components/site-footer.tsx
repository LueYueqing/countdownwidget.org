import Link from "next/link"

const links = [
  ["Help", "/help"],
  ["FAQ", "/faq"],
  ["Contact", "/contact"],
  ["API", "/api"],
  ["Terms", "/terms"],
  ["Privacy", "/privacy"],
  ["Accessibility", "/accessibility"],
  ["Pricing", "/pricing"],
]

function builtAt(value: string | undefined) {
  if (!value) return ""
  const date = new Date(value)
  if (Number.isNaN(date.getTime())) return ""
  const pad = (part: number) => String(part).padStart(2, "0")
  return `${date.getUTCFullYear()}-${pad(date.getUTCMonth() + 1)}-${pad(date.getUTCDate())} ${pad(date.getUTCHours())}:${pad(date.getUTCMinutes())} UTC`
}

export function SiteFooter() {
  const built = builtAt(process.env.BUILD_TIME)
  return (
    <footer className="mt-16 min-w-0 border-t">
      <nav className="flex w-full flex-wrap gap-x-5 gap-y-2 px-6 pt-8 pb-3 text-sm text-muted-foreground" aria-label="Site">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="hover:text-foreground">
            {label}
          </Link>
        ))}
      </nav>
      {built ? <p className="px-6 pb-6 text-[11px] leading-4 text-muted-foreground/45">Built {built}</p> : null}
    </footer>
  )
}
