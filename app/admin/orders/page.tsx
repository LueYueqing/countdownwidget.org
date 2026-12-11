import { Suspense } from "react"
import { formatMoney, formatWhen, listAdminOrders, requireAdmin } from "@/lib/admin"

const statusLabel: Record<string, string> = {
  pending: "待支付",
  paid: "已支付",
  refunded: "已退款",
}

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">正在读取。</p>}>
      <Orders />
    </Suspense>
  )
}

async function Orders() {
  await requireAdmin()
  const orders = await listAdminOrders()
  return (
    <div className="grid gap-4">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">订单</h1>
        <p className="mt-1 text-sm text-muted-foreground">{orders.length} 条 Lifetime 付款记录，按创建时间倒序。</p>
      </div>
      <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="bg-muted/60 text-xs text-muted-foreground">
            <tr>
              <th className="px-3 py-2 font-medium">用户</th>
              <th className="px-3 py-2 font-medium">金额</th>
              <th className="px-3 py-2 font-medium">状态</th>
              <th className="px-3 py-2 font-medium">创建</th>
              <th className="px-3 py-2 font-medium">支付</th>
            </tr>
          </thead>
          <tbody>
            {orders.length ? (
              orders.map((order, index) => (
                <tr key={`${order.email}-${order.created_at.toISOString()}-${index}`} className="border-t">
                  <td className="px-3 py-2">{order.email}</td>
                  <td className="px-3 py-2">{formatMoney(order.amount_cents, order.currency)}</td>
                  <td className="px-3 py-2">{statusLabel[order.status] || order.status}</td>
                  <td className="px-3 py-2 text-muted-foreground">{formatWhen(order.created_at)}</td>
                  <td className="px-3 py-2 text-muted-foreground">{formatWhen(order.paid_at || order.refunded_at)}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td className="px-3 py-6 text-muted-foreground" colSpan={5}>还没有订单。</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  )
}
