"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"

const items = [
  { href: "/admin", label: "概览" },
  { href: "/admin/users", label: "用户" },
  { href: "/admin/timers", label: "计时器" },
  { href: "/admin/orders", label: "订单" },
  { href: "/admin/settings", label: "系统配置" },
]

export function AdminNav({ email }: { email: string }) {
  const pathname = usePathname()
  return (
    <aside className="flex w-52 shrink-0 flex-col border-r bg-muted/40">
      <div className="px-4 py-4">
        <p className="text-sm font-semibold tracking-tight">管理后台</p>
        <p className="mt-1 truncate text-xs text-muted-foreground">{email}</p>
      </div>
      <nav className="grid gap-1 px-2" aria-label="管理">
        {items.map((item) => {
          const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href)
          return (
            <Link
              key={item.href}
              href={item.href}
              className={active ? "rounded-md bg-background px-3 py-2 text-sm font-medium" : "rounded-md px-3 py-2 text-sm text-muted-foreground hover:bg-background hover:text-foreground"}
              aria-current={active ? "page" : undefined}
            >
              {item.label}
            </Link>
          )
        })}
      </nav>
    </aside>
  )
}
