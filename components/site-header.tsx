"use client"

import { usePathname } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Logo } from "@/components/logo"

const tools = [
  { href: "/", label: "Countdown", match: (path: string) => path === "/" },
  { href: "/countup", label: "Count up", match: (path: string) => path.startsWith("/countup") },
  { href: "/clock", label: "Clock", match: (path: string) => path.startsWith("/clock") },
  { href: "/ticker", label: "Ticker", match: (path: string) => path.startsWith("/ticker") },
  { href: "/stopwatch", label: "Stopwatch", match: (path: string) => path.startsWith("/stopwatch") },
  {
    href: "/timer",
    label: "Timer",
    match: (path: string) => path.startsWith("/timer") || /^\/\d/.test(path),
  },
]

export function HeaderView({ pathname, session }: { pathname: string; session: { name: string } | null }) {
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark")
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("cw-theme", next ? "dark" : "light")
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="flex w-full flex-wrap items-center gap-3 px-6 py-3">
        <Link href="/" aria-label="Countdown Widget" className="shrink-0">
          <Logo />
        </Link>
        <nav className="flex flex-wrap items-center gap-1 text-sm" aria-label="Tools">
          {tools.map((tool) => {
            const active = tool.match(pathname)
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className={active ? "rounded-md bg-muted px-2.5 py-1 text-foreground" : "rounded-md px-2.5 py-1 text-muted-foreground hover:text-foreground"}
                aria-current={active ? "page" : undefined}
              >
                {tool.label}
              </Link>
            )
          })}
        </nav>
        <div className="ml-auto flex items-center gap-2">
          <Button type="button" variant="ghost" size="sm" className="rounded-full" onClick={toggleTheme}>
            Theme
          </Button>
          <Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/pricing" />}>
            Pricing
          </Button>
          {session ? (
            <DropdownMenu>
              <DropdownMenuTrigger render={<Button variant="outline" size="sm" className="rounded-full" />}>
                {session.name}
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="min-w-60">
                <DropdownMenuItem className="whitespace-nowrap py-2" render={<Link href="/pricing" />}>
                  Upgrade now
                </DropdownMenuItem>
                <DropdownMenuItem className="whitespace-nowrap py-2" render={<Link href="/my" />}>
                  My counters
                </DropdownMenuItem>
                <DropdownMenuItem className="whitespace-nowrap py-2" render={<Link href="/pricing" />}>
                  Switch plan
                </DropdownMenuItem>
                <DropdownMenuItem className="whitespace-nowrap py-2" render={<Link href="/billing-update" />}>
                  Update billing details
                </DropdownMenuItem>
                <DropdownMenuItem className="whitespace-nowrap py-2" render={<Link href="/accounts/password/change" />}>
                  Change password
                </DropdownMenuItem>
                <DropdownMenuSeparator className="my-1.5" />
                <DropdownMenuItem className="whitespace-nowrap py-2" render={<Link href="/accounts/logout" />}>
                  Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/accounts/login" />}>
                Log in
              </Button>
              <Button size="sm" className="rounded-full" render={<Link href="/accounts/signup" />}>
                Sign up
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}

export function SiteHeader({ session }: { session: { name: string } | null }) {
  const pathname = usePathname()
  return <HeaderView pathname={pathname} session={session} />
}

export function SiteHeaderFallback() {
  return <HeaderView pathname="/" session={null} />
}
