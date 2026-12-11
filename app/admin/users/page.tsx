import { Suspense } from "react"
import { formatWhen, listAdminUsers, requireAdmin } from "@/lib/admin"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

export default function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">正在读取。</p>}>
      <Users searchParams={searchParams} />
    </Suspense>
  )
}

async function Users({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await requireAdmin()
  const q = (await searchParams).q?.trim() || ""
  const users = await listAdminUsers(q)
  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-end justify-between gap-3">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">用户</h1>
          <p className="mt-1 text-sm text-muted-foreground">{users.length} 条，按注册时间倒序。</p>
        </div>
        <form action="/admin/users" className="flex w-full max-w-sm gap-2">
          <Input name="q" defaultValue={q} placeholder="邮箱或名字" aria-label="搜索用户" />
          <Button type="submit" variant="outline">搜索</Button>
        </form>
      </div>
      <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="bg-muted/60 text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">邮箱</th>
              <th className="px-3 py-2 font-medium">名字</th>
              <th className="px-3 py-2 font-medium">计时器</th>
              <th className="px-3 py-2 font-medium">展示</th>
              <th className="px-3 py-2 font-medium">状态</th>
              <th className="px-3 py-2 font-medium">注册</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user.email} className="border-t">
                <td className="px-3 py-2">{user.email}</td>
                <td className="px-3 py-2">{user.name || "—"}</td>
                <td className="px-3 py-2">{user.timers}</td>
                <td className="px-3 py-2">{Number(user.shown)}</td>
                <td className="px-3 py-2 text-muted-foreground">
                  {[
                    user.is_admin ? "管理员" : "",
                    user.email_verified_at ? "已验证" : "未验证",
                    user.lifetime_at ? "Lifetime" : user.plan,
                  ]
                    .filter(Boolean)
                    .join(" · ")}
                </td>
                <td className="px-3 py-2 text-muted-foreground">{formatWhen(user.created_at)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
