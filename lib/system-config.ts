import { query } from "@/lib/db"

export const MAIL_KEYS = {
  resendApiKey: "resend_api_key",
  resendFrom: "resend_from",
} as const

const DEFAULT_FROM = "Countdown Widget <hello@countdownwidget.org>"

let ready: Promise<void> | null = null

async function migrateSystemConfig() {
  await query(`
    create table if not exists public.system_config (
      key text primary key,
      value text not null default '',
      updated_at timestamptz not null default now(),
      updated_by text
    )
  `)
}

export function ensureSystemConfigSchema() {
  if (!ready) {
    ready = migrateSystemConfig().catch((error) => {
      ready = null
      throw error
    })
  }
  return ready
}

export async function getConfigValue(key: string) {
  await ensureSystemConfigSchema()
  const rows = await query<{ value: string }>("select value from public.system_config where key = $1", [key])
  return (rows[0]?.value || "").trim()
}

export async function setConfigValue(key: string, value: string, updatedBy?: string | null) {
  await ensureSystemConfigSchema()
  await query(
    `insert into public.system_config (key, value, updated_at, updated_by)
     values ($1, $2, now(), $3)
     on conflict (key) do update
     set value = excluded.value,
         updated_at = now(),
         updated_by = excluded.updated_by`,
    [key, value, updatedBy || null],
  )
}

export function maskSecret(value: string) {
  const trimmed = value.trim()
  if (!trimmed) return ""
  if (trimmed.length <= 8) return "••••"
  return `${trimmed.slice(0, 4)}…${trimmed.slice(-4)}`
}

export type MailRuntimeSettings = {
  apiKey: string
  from: string
  apiKeySource: "db" | "env" | "empty"
  fromSource: "db" | "env" | "default"
}

export async function getMailRuntimeSettings(): Promise<MailRuntimeSettings> {
  const dbKey = await getConfigValue(MAIL_KEYS.resendApiKey)
  const dbFrom = await getConfigValue(MAIL_KEYS.resendFrom)
  const envKey = (process.env.RESEND_API_KEY || "").trim()
  const envFrom = (process.env.RESEND_FROM || "").trim()

  const apiKey = dbKey || envKey
  const apiKeySource = dbKey ? "db" : envKey ? "env" : "empty"
  const from = dbFrom || envFrom || DEFAULT_FROM
  const fromSource = dbFrom ? "db" : envFrom ? "env" : "default"

  return { apiKey, from, apiKeySource, fromSource }
}

export type MailAdminSettings = {
  from: string
  fromSource: "db" | "env" | "default"
  apiKeySet: boolean
  apiKeyHint: string
  apiKeySource: "db" | "env" | "empty"
  ready: boolean
  defaultFrom: string
}

export async function getMailAdminSettings(): Promise<MailAdminSettings> {
  const runtime = await getMailRuntimeSettings()
  return {
    from: runtime.from,
    fromSource: runtime.fromSource,
    apiKeySet: Boolean(runtime.apiKey),
    apiKeyHint: runtime.apiKey ? maskSecret(runtime.apiKey) : "未配置",
    apiKeySource: runtime.apiKeySource,
    ready: Boolean(runtime.apiKey),
    defaultFrom: DEFAULT_FROM,
  }
}

export async function saveMailSettings(input: {
  from: string
  apiKey?: string
  updatedBy?: string | null
}) {
  const from = input.from.trim()
  if (!from) throw new Error("请填写发件人 From")
  if (from.length > 200) throw new Error("发件人过长")

  await setConfigValue(MAIL_KEYS.resendFrom, from, input.updatedBy)

  const apiKey = (input.apiKey || "").trim()
  if (apiKey) {
    await setConfigValue(MAIL_KEYS.resendApiKey, apiKey, input.updatedBy)
  }
}
