import { Suspense } from "react"
import { requireAdmin } from "@/lib/admin"
import { stripeConfigured } from "@/lib/billing"
import { emailConfigStatus } from "@/lib/email"

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">正在读取。</p>}>
      <Settings />
    </Suspense>
  )
}

async function Settings() {
  await requireAdmin()
  const email = emailConfigStatus()
  const authSecretSet = Boolean((process.env.AUTH_SECRET || "").trim())
  const databaseSet = Boolean((process.env.DATABASE_URL || "").trim())
  const stripeSet = stripeConfigured()
  const stripeWebhookSet = Boolean((process.env.STRIPE_WEBHOOK_SECRET || "").trim())
  const rows = [
    ["服务商", email.provider],
    ["状态", email.ready ? "可以发信" : "缺少 RESEND_API_KEY，注册确认信发不出去"],
    ["发件人 From", email.fromIsDefault ? `${email.from}（默认，未设 RESEND_FROM）` : email.from],
    ["API 密钥", email.apiKeySet ? `已配置（${email.apiKeyHint}）` : "未配置"],
    ["邮件里的站点地址", email.site],
  ]
  const other = [
    ["DATABASE_URL", databaseSet ? "已配置" : "未配置"],
    ["AUTH_SECRET", authSecretSet ? "已配置" : "未配置"],
    ["Stripe", stripeSet ? "已配置" : "未配置"],
    ["STRIPE_WEBHOOK_SECRET", stripeWebhookSet ? "已配置" : "未配置"],
  ]
  return (
    <div className="grid max-w-3xl gap-8">
      <div>
        <h1 className="text-xl font-semibold tracking-tight">系统配置</h1>
        <p className="mt-1 text-sm text-muted-foreground">
          只读查看当前环境变量是否就绪。改值请到 Vercel 项目环境变量，改完重新部署后这里才会更新。密钥只显示前后几位，不会整段写出。
        </p>
      </div>

      <section className="grid gap-3">
        <h2 className="text-sm font-medium">注册 / 重置密码邮件（Resend）</h2>
        <p className="text-sm text-muted-foreground">
          代码在 <code className="text-foreground">lib/email.ts</code>，注册流程在{" "}
          <code className="text-foreground">lib/auth-actions.ts</code> 里调用。环境变量：
          <code className="text-foreground"> RESEND_API_KEY</code>、可选{" "}
          <code className="text-foreground">RESEND_FROM</code>。
        </p>
        <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
          <table className="w-full text-left text-sm">
            <tbody>
              {rows.map(([label, value]) => (
                <tr key={label} className="border-t first:border-t-0">
                  <th className="w-44 bg-muted/40 px-3 py-2.5 align-top font-medium text-muted-foreground">{label}</th>
                  <td className="px-3 py-2.5 break-all text-foreground">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid gap-3">
        <h2 className="text-sm font-medium">其它环境</h2>
        <div className="overflow-x-auto rounded-xl ring-1 ring-foreground/10">
          <table className="w-full text-left text-sm">
            <tbody>
              {other.map(([label, value]) => (
                <tr key={label} className="border-t first:border-t-0">
                  <th className="w-44 bg-muted/40 px-3 py-2.5 font-medium text-muted-foreground">{label}</th>
                  <td className="px-3 py-2.5 text-foreground">{value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>
    </div>
  )
}
