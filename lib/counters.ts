import { query } from "@/lib/db"
import {
  configFromSearch,
  configToSearch,
  timerPath,
  type BuilderKind,
  type WidgetConfig,
} from "@/lib/widget"

const KINDS: BuilderKind[] = ["countdown", "countup", "clock", "ticker"]

type CounterRow = {
  public_id: string
  kind: string
  name: string
  settings: { search?: string } | null
}

export type StoredTimer = {
  publicId: string
  kind: BuilderKind
  name: string
  config: WidgetConfig
}

export type MadeTimer = StoredTimer & { path: string }

function asKind(value: string): BuilderKind | null {
  return KINDS.includes(value as BuilderKind) ? (value as BuilderKind) : null
}

function readConfig(kind: BuilderKind, settings: CounterRow["settings"]): WidgetConfig {
  const search = settings && typeof settings.search === "string" ? settings.search : ""
  return configFromSearch(search, kind)
}

export async function insertTimer(userId: string | null, input: WidgetConfig): Promise<MadeTimer> {
  const kind = asKind(input.kind) ?? "countdown"
  const clean = configFromSearch(configToSearch({ ...input, kind }, true), kind)
  const name = clean.name.trim().slice(0, 80) || "Timer"
  clean.name = name
  const rows = await query<{ public_id: string }>(
    `insert into public.counters (user_id, kind, name, settings)
     values ($1, $2, $3, $4::jsonb)
     returning public_id::text`,
    [userId, kind, name, JSON.stringify({ search: configToSearch(clean, true) })],
  )
  const publicId = rows[0].public_id
  return { publicId, kind, name, config: clean, path: timerPath(kind, publicId, name) }
}

export async function findTimer(id: string): Promise<StoredTimer | null> {
  if (!/^\d{1,18}$/.test(id)) return null
  const rows = await query<CounterRow>(
    `select public_id::text, kind, name, settings
     from public.counters
     where public_id = $1::bigint`,
    [id],
  )
  const row = rows[0]
  if (!row) return null
  const kind = asKind(row.kind)
  if (!kind) return null
  const config = readConfig(kind, row.settings)
  return { publicId: row.public_id, kind, name: row.name || config.name, config }
}

export async function listTimers(userId: string): Promise<MadeTimer[]> {
  const rows = await query<CounterRow>(
    `select public_id::text, kind, name, settings
     from public.counters
     where user_id = $1
       and kind in ('countdown', 'countup', 'clock', 'ticker')
     order by updated_at desc
     limit 100`,
    [userId],
  )
  return rows.flatMap((row) => {
    const kind = asKind(row.kind)
    if (!kind) return []
    const config = readConfig(kind, row.settings)
    const name = row.name || config.name
    return [{ publicId: row.public_id, kind, name, config, path: timerPath(kind, row.public_id, name) }]
  })
}

export async function deleteTimer(userId: string, id: string) {
  if (!/^\d{1,18}$/.test(id)) return
  await query(`delete from public.counters where public_id = $1::bigint and user_id = $2`, [id, userId])
}
