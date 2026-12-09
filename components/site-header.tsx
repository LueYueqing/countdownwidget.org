"use client"

import { useSyncExternalStore } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Logo } from "@/components/logo"
import { readSession, type Session } from "@/lib/account"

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

export function HeaderView({ pathname, session }: { pathname: string; session: Session | null }) {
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
              <DropdownMenuContent align="end">
                <DropdownMenuItem render={<Link href="/pricing" />}>Upgrade now</DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/my" />}>My counters</DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/pricing" />}>Switch plan</DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/billing-update" />}>Update billing details</DropdownMenuItem>
                <DropdownMenuItem render={<Link href="/accounts/password/change" />}>Change password</DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem render={<Link href="/accounts/logout" />}>Log out</DropdownMenuItem>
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

function subscribeSession(onStoreChange: () => void) {
  window.addEventListener("cw-session", onStoreChange)
  window.addEventListener("storage", onStoreChange)
  return () => {
    window.removeEventListener("cw-session", onStoreChange)
    window.removeEventListener("storage", onStoreChange)
  }
}

export function SiteHeader() {
  const pathname = usePathname()
  const session = useSyncExternalStore(subscribeSession, readSession, () => null)
  return <HeaderView pathname={pathname} session={session} />
}

export function SiteHeaderFallback() {
  return <HeaderView pathname="/" session={null} />
}
