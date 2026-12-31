import { Suspense } from "react"
import Link from "next/link"
import {
  adminTimerPath,
  formatWhen,
  listAdminTimers,
  parseAdminTimerDir,
  parseAdminTimerSort,
  requireAdmin,
  type AdminTimerSort,
} from "@/lib/admin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

const kinds = ["", "countdown", "countup", "clock", "ticker"]

function timersHref(input: { q?: string; kind?: string; sort?: string; dir?: string }) {
  const params = new URLSearchParams()
  if (input.q) params.set("q", input.q)
  if (input.kind) params.set("kind", input.kind)
  if (input.sort && input.sort !== "created") params.set("sort", input.sort)
  if (input.dir && input.dir !== "desc") params.set("dir", input.dir)
  const query = params.toString()
  return query ? `/admin/timers?${query}` : "/admin/timers"
}

function SortHead({
  label,
  column,
  sort,
  dir,
  q,
  kind,
}: {
  label: string
  column: AdminTimerSort
  sort: AdminTimerSort
  dir: "asc" | "desc"
  q: string
  kind: string
}) {
  const active = sort === column
  const nextDir = active && dir === "desc" ? "asc" : "desc"
  return (
    <th className="px-3 py-2 font-medium">
      <Link
        href={timersHref({ q, kind, sort: column, dir: nextDir })}
        className="inline-flex items-center gap-1 hover:text-foreground"
        aria-sort={active ? (dir === "asc" ? "ascending" : "descending") : "none"}
      >
        {label}
        <span aria-hidden="true">{active ? (dir === "asc" ? "↑" : "↓") : "↕"}</span>
      </Link>
    </th>
  )
}

export default function Page({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; kind?: string; sort?: string; dir?: string }>
}) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">正在读取。</p>}>
      <Timers searchParams={searchParams} />
    </Suspense>
  )
}

async function Timers({
  searchParams,
}: {
  searchParams: Promise<{ q?: string; kind?: string; sort?: string; dir?: string }>
}) {
  await requireAdmin()
  const params = await searchParams
  const q = params.q?.trim() || ""
  const kind = params.kind?.trim() || ""
  const sort = parseAdminTimerSort(params.sort)
  const dir = parseAdminTimerDir(params.dir)
  const timers = await listAdminTimers(q, kind, sort, dir)
  const sortLabel = sort === "last_shown" ? "最近展示" : "创建时间"
  const dirLabel = dir === "asc" ? "正序" : "倒序"
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">计时器</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            {timers.length} 条，按{sortLabel}
            {dirLabel}。
          </p>
        </div>
        <form action="/admin/timers" className="flex w-full max-w-md gap-2">
          {kind ? <input type="hidden" name="kind" value={kind} /> : null}
          {sort !== "created" ? <input type="hidden" name="sort" value={sort} /> : null}
          {dir !== "desc" ? <input type="hidden" name="dir" value={dir} /> : null}
          <Input name="q" defaultValue={q} placeholder="名称、短码或邮箱" aria-label="搜索计时器" />
          <Button type="submit" variant="outline">
            搜索
          </Button>
        </form>
      </div>
      <div className="flex flex-wrap gap-2 text-sm">
        {kinds.map((item) => {
          const href = timersHref({ q, kind: item, sort, dir })
          const active = kind === item
          return (
            <Link key={item || "all"} href={href} className={active ? "rounded-full bg-foreground px-3 py-1 text-background" : "rounded-full bg-muted px-3 py-1"}>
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
              <SortHead label="最近展示" column="last_shown" sort={sort} dir={dir} q={q} kind={kind} />
              <SortHead label="创建" column="created" sort={sort} dir={dir} q={q} kind={kind} />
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
