"use server"

import { requireAdmin } from "@/lib/admin"
import { sendAdminTestMail } from "@/lib/email"
import { saveMailSettings } from "@/lib/system-config"

export type SettingsState = { error?: string; message?: string } | null

export async function saveMailConfig(_state: SettingsState, formData: FormData): Promise<SettingsState> {
  const admin = await requireAdmin()
  try {
    await saveMailSettings({
      from: String(formData.get("from") || ""),
      apiKey: String(formData.get("apiKey") || ""),
      updatedBy: admin.id,
    })
    return { message: "已保存到 system_config。密钥留空则保留原值。" }
  } catch (error) {
    return { error: error instanceof Error ? error.message : "保存失败" }
  }
}

export async function sendTestMail(_state: SettingsState, formData: FormData): Promise<SettingsState> {
  await requireAdmin()
  const to = String(formData.get("to") || "").trim()
  const error = await sendAdminTestMail(to)
  if (error) return { error }
  return { message: `测试邮件已发送至 ${to}` }
}
