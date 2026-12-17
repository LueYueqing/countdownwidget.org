import { Suspense } from "react"
import Link from "next/link"
import { requireUser } from "@/lib/dashboard"
import { listTimers } from "@/lib/counters"
import { userHasLifetime } from "@/lib/billing"

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading.</p>}>
      <Overview />
    </Suspense>
  )
}

async function Overview() {
  const session = await requireUser()
  const [counters, lifetime] = await Promise.all([listTimers(session.id), userHasLifetime(session.id)])
  const cards = [
    ["Account", session.email, "Signed in"],
    ["Plan", lifetime ? "Lifetime" : "Free", lifetime ? "Site link removed on your embeds" : "Embeds keep the site link"],
    ["Timers", String(counters.length), counters.length === 1 ? "Saved on this account" : "Saved on this account"],
  ]
  const links = [
    ["My counters", "/dashboard/timers", "Edit, copy, or delete timers saved while logged in."],
    ["Plan", "/dashboard/plan", "Compare Free and Lifetime, or buy Lifetime."],
    ["Billing", "/dashboard/billing", "Open the Stripe portal for receipts and card details."],
    ["Password", "/dashboard/password", "Request a reset link for this account."],
  ]
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">Overview</h1>
        <p className="mt-1 text-sm text-muted-foreground">Your account, plan, and shortcuts for the tools that used to live in the header menu.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-3">
        {cards.map(([label, value, note]) => (
          <section key={label} className="rounded-xl bg-card px-4 py-3 ring-1 ring-foreground/10">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-2 break-all text-lg font-semibold tracking-tight">{value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{note}</p>
          </section>
        ))}
      </div>
      <section className="grid gap-2">
        <h2 className="text-sm font-medium">Shortcuts</h2>
        <ul className="grid gap-2">
          {links.map(([label, href, note]) => (
            <li key={href}>
              <Link href={href} className="block rounded-xl px-4 py-3 ring-1 ring-foreground/10 hover:bg-muted/40">
                <p className="text-sm font-medium text-foreground">{label}</p>
                <p className="mt-1 text-sm text-muted-foreground">{note}</p>
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
