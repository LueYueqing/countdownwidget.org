import { Suspense } from "react"
import { AdminMailSettings } from "@/components/admin-mail-settings"
import { requireAdmin } from "@/lib/admin"
import { stripeConfigured } from "@/lib/billing"
import { getMailAdminSettings } from "@/lib/system-config"

export default function Page() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">正在读取。</p>}>
      <Settings />
    </Suspense>
  )
}

async function Settings() {
  const admin = await requireAdmin()
  const mail = await getMailAdminSettings()
  const authSecretSet = Boolean((process.env.AUTH_SECRET || "").trim())
  const databaseSet = Boolean((process.env.DATABASE_URL || "").trim())
  const stripeSet = stripeConfigured()
  const stripeWebhookSet = Boolean((process.env.STRIPE_WEBHOOK_SECRET || "").trim())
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
          发件箱等运营配置写入 <code className="text-foreground">system_config</code>，可在后台改，不必为改 From
          重新部署。密钥只显示前后几位。
        </p>
      </div>

      <AdminMailSettings
        from={mail.from}
        fromSource={mail.fromSource}
        apiKeySet={mail.apiKeySet}
        apiKeyHint={mail.apiKeyHint}
        apiKeySource={mail.apiKeySource}
        ready={mail.ready}
        defaultFrom={mail.defaultFrom}
        adminEmail={admin.email}
      />

      <section className="grid gap-3">
        <h2 className="text-sm font-medium">其它环境（只读）</h2>
        <p className="text-sm text-muted-foreground">这些仍在 Vercel 环境变量里，改完需重新部署。</p>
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
