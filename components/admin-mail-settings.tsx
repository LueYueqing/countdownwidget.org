"use client"

import { useEffect, useActionState } from "react"
import { useRouter } from "next/navigation"
import { saveMailConfig, sendTestMail, type SettingsState } from "@/lib/admin-settings-actions"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"

type Props = {
  from: string
  fromSource: string
  apiKeySet: boolean
  apiKeyHint: string
  apiKeySource: string
  ready: boolean
  defaultFrom: string
  adminEmail: string
}

function sourceLabel(source: string) {
  if (source === "db") return "system_config"
  if (source === "env") return "环境变量"
  if (source === "default") return "默认值"
  return "未配置"
}

export function AdminMailSettings(props: Props) {
  const router = useRouter()
  const [saveState, saveAction, saving] = useActionState(saveMailConfig, null as SettingsState)
  const [testState, testAction, testing] = useActionState(sendTestMail, null as SettingsState)
  const notice = saveState?.message || saveState?.error || testState?.message || testState?.error
  const noticeError = Boolean(saveState?.error || testState?.error)

  useEffect(() => {
    if (saveState?.message) router.refresh()
  }, [saveState?.message, router])

  return (
    <section className="grid gap-4">
      <div>
        <h2 className="text-sm font-medium">注册 / 重置密码邮件（Resend）</h2>
        <p className="mt-1 text-sm text-muted-foreground">
          优先读 <code className="text-foreground">system_config</code> 表；表里没有时回退到 Vercel 环境变量{" "}
          <code className="text-foreground">RESEND_API_KEY</code> / <code className="text-foreground">RESEND_FROM</code>
          。当前状态：{props.ready ? "可以发信" : "还不能发信"}。
        </p>
      </div>

      <form action={saveAction} className="grid gap-3 rounded-xl p-4 ring-1 ring-foreground/10">
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">发件人 From</span>
          <Input name="from" defaultValue={props.from} placeholder={props.defaultFrom} required />
          <span className="text-xs text-muted-foreground">当前来源：{sourceLabel(props.fromSource)}</span>
        </label>
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">Resend API 密钥</span>
          <Input name="apiKey" type="password" autoComplete="off" placeholder={props.apiKeySet ? `已配置（${props.apiKeyHint}），留空保留` : "re_…"} />
          <span className="text-xs text-muted-foreground">当前来源：{sourceLabel(props.apiKeySource)}</span>
        </label>
        <div>
          <Button type="submit" disabled={saving}>
            {saving ? "保存中…" : "保存到 system_config"}
          </Button>
        </div>
      </form>

      <form action={testAction} className="grid gap-3 rounded-xl p-4 ring-1 ring-foreground/10">
        <label className="grid gap-1.5 text-sm">
          <span className="font-medium">发测试邮件</span>
          <Input name="to" type="email" defaultValue={props.adminEmail} required />
        </label>
        <div>
          <Button type="submit" variant="outline" disabled={testing || !props.ready}>
            {testing ? "发送中…" : "发送测试邮件"}
          </Button>
        </div>
      </form>

      {notice ? (
        <p className={noticeError ? "text-sm text-destructive" : "text-sm text-foreground"}>{notice}</p>
      ) : null}
    </section>
  )
}
