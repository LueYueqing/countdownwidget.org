import { Suspense } from "react"
import Link from "next/link"
import { adminStats, formatMoney, requireAdmin } from "@/lib/admin"

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">正在读取。</p>}>
      <Overview />
    </Suspense>
  )
}

async function Overview() {
  await requireAdmin()
  const stats = await adminStats()
  const cards = [
    ["注册用户", stats.users, "人"],
    ["已验证邮箱", stats.verified, "人"],
    ["Lifetime", stats.lifetime, "人"],
    ["近 7 天新用户", stats.usersWeek, "人"],
    ["计时器", stats.timers, "个"],
    ["用户创建的计时器", stats.ownedTimers, "个"],
    ["近 7 天新建", stats.timersWeek, "个"],
    ["展示次数", stats.shown, "次"],
    ["点击次数", stats.clicks, "次"],
    ["已付款", formatMoney(stats.paidCents, "usd"), `${stats.paidOrders} 笔`],
  ]
  return (
    <div className="grid gap-6">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">概览</h1>
        <p className="mt-1 text-sm text-muted-foreground">注册用户、他们建过的计时器，以及展示和付款。</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
        {cards.map(([label, value, note]) => (
          <section key={label} className="rounded-xl bg-card px-4 py-3 ring-1 ring-foreground/10">
            <p className="text-xs text-muted-foreground">{label}</p>
            <p className="mt-2 text-2xl font-semibold tracking-tight">{value}</p>
            <p className="mt-1 text-xs text-muted-foreground">{note}</p>
          </section>
        ))}
      </div>
      <section className="grid gap-3">
        <h2 className="text-sm font-medium">按类型</h2>
        <div className="flex flex-wrap gap-2">
          {stats.kinds.length ? (
            stats.kinds.map((item) => (
              <Link
                key={item.kind}
                href={`/admin/timers?kind=${item.kind}`}
                className="rounded-full bg-muted px-3 py-1 text-sm"
              >
                {item.kind} · {item.total}
              </Link>
            ))
          ) : (
            <p className="text-sm text-muted-foreground">还没有计时器。</p>
          )}
        </div>
        <p className="text-sm text-muted-foreground">
          未绑定账号的计时器 {stats.timers - stats.ownedTimers} 个。待支付订单 {stats.pendingOrders} 笔。
        </p>
      </section>
    </div>
  )
}
