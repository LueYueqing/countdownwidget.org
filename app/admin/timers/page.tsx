import { Suspense } from "react"
import Link from "next/link"
import { adminTimerPath, formatWhen, listAdminTimers, requireAdmin } from "@/lib/admin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const kinds = ["", "countdown", "countup", "clock", "ticker"]

export default function Page({ searchParams }: { searchParams: Promise<{ q?: string; kind?: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">正在读取。</p>}>
      <Timers searchParams={searchParams} />
    </Suspense>
  )
}

async function Timers({ searchParams }: { searchParams: Promise<{ q?: string; kind?: string }> }) {
  await requireAdmin()
  const params = await searchParams
  const q = params.q?.trim() || ""
  const kind = params.kind?.trim() || ""
  const timers = await listAdminTimers(q, kind)
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">计时器</h1>
          <p className="mt-1 text-sm text-muted-foreground">{timers.length} 条，按创建时间倒序。</p>
        </div>
        <form action="/admin/timers" className="flex w-full max-w-md gap-2">
          {kind ? <input type="hidden" name="kind" value={kind} /> : null}
          <Input name="q" defaultValue={q} placeholder="名称、短码或邮箱" aria-label="搜索计时器" />
          <Button type="submit" variant="outline">搜索</Button>
        </form>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {kinds.map((item) => {
          const href = item ? `/admin/timers?kind=${item}` : "/admin/timers"
          const active = kind === item
          return (
            <Link key={item || "all"} href={q ? `${href}${item ? "&" : "?"}q=${encodeURIComponent(q)}` : href} className={active ? "rounded-full bg-foreground px-3 py-1 text-background" : "rounded-full bg-muted px-3 py-1"}>
              {item || "全部"}
            </Link>
          )
        })}
      </div>
      <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
        <table className="w-full min-w-[860px] text-left text-sm">
          <thead className="bg-muted/60 text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">名称</th>
              <th className="px-3 py-2 font-medium">类型</th>
              <th className="px-3 py-2 font-medium">主人</th>
              <th className="px-3 py-2 font-medium">展示</th>
              <th className="px-3 py-2 font-medium">点击</th>
              <th className="px-3 py-2 font-medium">最近展示</th>
              <th className="px-3 py-2 font-medium">创建</th>
            </tr>
          </thead>
          <tbody>
            {timers.map((timer) => (
              <tr key={timer.slug} className="border-t">
                <td className="px-3 py-2">
                  <Link href={adminTimerPath(timer.kind, timer.slug)} className="underline underline-offset-4" target="_blank" rel="noreferrer">
                    {timer.name}
                  </Link>
                  <p className="text-xs text-muted-foreground">{timer.slug}</p>
                </td>
                <td className="px-3 py-2">{timer.kind}</td>
                <td className="px-3 py-2">{timer.email || "未登录创建"}</td>
                <td className="px-3 py-2">{Number(timer.shown_count)}</td>
                <td className="px-3 py-2">{Number(timer.click_count)}</td>
                <td className="px-3 py-2 text-muted-foreground">{formatWhen(timer.last_shown_at)}</td>
                <td className="px-3 py-2 text-muted-foreground">{formatWhen(timer.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
