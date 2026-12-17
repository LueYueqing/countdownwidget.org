"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const items = [
  { href: "/dashboard", label: "Overview" },
  { href: "/dashboard/timers", label: "My counters" },
  { href: "/dashboard/plan", label: "Plan" },
  { href: "/dashboard/billing", label: "Billing" },
  { href: "/dashboard/password", label: "Password" },
]

export function DashboardNav({ email }: { email: string }) {
  const pathname = usePathname()
  return (
    <aside className="flex w-52 shrink-0 flex-col border-r bg-muted/40">
      <div className="px-4 py-3">
        <p className="text-sm font-semibold tracking-tight">Dashboard</p>
        <p className="mt-0.5 truncate text-xs text-muted-foreground">{email}</p>
      </div>
      <nav className="grid content-start gap-0.5 px-2" aria-label="Dashboard">
        {items.map((item) => {
          const active = item.href === "/dashboard" ? pathname === "/dashboard" : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={
                active
                  ? "rounded-md bg-background px-3 py-1.5 text-sm font-medium"
                  : "rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-background hover:text-foreground"
              }
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
      <div className="mt-auto grid gap-0.5 border-t px-2 py-2">
        <Link href="/" className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-background hover:text-foreground">
          Back to site
        </Link>
        <Link href="/accounts/logout" className="rounded-md px-3 py-1.5 text-sm text-muted-foreground hover:bg-background hover:text-foreground">
          Log out
        </Link>
      </div>
    </aside>
  )
}
