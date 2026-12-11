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

function AccountActions({
  session,
  compact,
  onTheme,
}: {
  session: { name: string } | null
  compact?: boolean
  onTheme: () => void
}) {
  const buttonClass = compact ? "h-7 rounded-full px-2" : "rounded-full"
  return (
    <div className={compact ? "flex items-center gap-1" : "ml-auto flex items-center gap-2"}>
      {compact ? null : (
        <Button type="button" variant="ghost" size="sm" className="rounded-full" onClick={onTheme}>
          Theme
        </Button>
      )}
      {compact ? null : (
        <Button variant="ghost" size="sm" className="rounded-full" render={<Link href="/pricing" />}>
          Pricing
        </Button>
      )}
      {session ? (
        <DropdownMenu>
          <DropdownMenuTrigger render={<Button variant="outline" size="sm" className={compact ? "h-7 max-w-24 truncate rounded-full px-2" : "rounded-full"} />}>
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
          <Button variant="ghost" size="sm" className={buttonClass} render={<Link href="/accounts/login" />}>
            Log in
          </Button>
          <Button size="sm" className={buttonClass} render={<Link href="/accounts/signup" />}>
            Sign up
          </Button>
        </>
      )}
    </div>
  )
}

export function HeaderView({ pathname, session }: { pathname: string; session: { name: string } | null }) {
  function toggleTheme() {
    const next = !document.documentElement.classList.contains("dark")
    document.documentElement.classList.toggle("dark", next)
    localStorage.setItem("cw-theme", next ? "dark" : "light")
  }

  return (
    <header className="sticky top-0 z-40 border-b bg-background">
      <div className="flex w-full flex-col gap-1 px-3 py-2 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3 sm:px-6 sm:py-3">
        <div className="flex items-center gap-2 sm:contents">
          <Link href="/" aria-label="Countdown Widget" className="shrink-0">
            <Logo />
          </Link>
          <div className="ml-auto sm:hidden">
            <AccountActions session={session} compact onTheme={toggleTheme} />
          </div>
        </div>
        <nav className="-mx-3 flex items-center gap-1 overflow-x-auto px-3 text-sm [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:overflow-visible sm:px-0 [&::-webkit-scrollbar]:hidden" aria-label="Tools">
          {tools.map((tool) => {
            const active = tool.match(pathname)
            return (
              <Link
                key={tool.href}
                href={tool.href}
                className={active ? "shrink-0 rounded-md bg-muted px-2.5 py-1 whitespace-nowrap text-foreground" : "shrink-0 rounded-md px-2.5 py-1 whitespace-nowrap text-muted-foreground hover:text-foreground"}
                aria-current={active ? "page" : undefined}
              >
              {tool.label}
            </Link>
          )
          })}
          <Button type="button" variant="ghost" size="sm" className="h-7 shrink-0 rounded-full px-2 sm:hidden" onClick={toggleTheme}>
            Theme
          </Button>
        </nav>
        <div className="hidden sm:contents">
          <AccountActions session={session} onTheme={toggleTheme} />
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
