import Link from "next/link"

const links = [
  ["Help", "/info/help"],
  ["FAQ", "/info/faq"],
  ["Contact", "/info/contact"],
  ["API", "/api"],
  ["Terms", "/info/tos"],
  ["Privacy", "/info/privacy"],
  ["Accessibility", "/info/accessibility"],
  ["Pricing", "/pricing"],
]

export function SiteFooter() {
  return (
    <footer className="mt-16 border-t">
      <nav className="flex w-full flex-wrap gap-x-5 gap-y-2 px-6 py-8 text-sm text-muted-foreground" aria-label="Site">
        {links.map(([label, href]) => (
          <Link key={href} href={href} className="hover:text-foreground">
            {label}
          </Link>
        ))}
      </nav>
    </footer>
  )
}
