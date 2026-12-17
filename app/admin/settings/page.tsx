import { Suspense } from "react"
import { AdminMailSettings } from "@/components/admin-mail-settings"
import { requireAdmin } from "@/lib/admin"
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
    </div>
  )
}
