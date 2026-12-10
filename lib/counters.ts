import { query } from "@/lib/db"
import {
  configFromSearch,
  sanitizeConfig,
  timerPath,
  type BuilderKind,
  type WidgetConfig,
} from "@/lib/widget"

const KINDS: BuilderKind[] = ["countdown", "countup", "clock", "ticker"]

type CounterSettings = {
  search?: unknown
  config?: unknown
}

type CounterRow = {
  public_id: string
  kind: string
  name: string
  settings: CounterSettings | null
  last_shown_at?: Date | string | null
  shown_count?: string | number | null
}

export type StoredTimer = {
  publicId: string
  kind: BuilderKind
  name: string
  config: WidgetConfig
}

export type MadeTimer = StoredTimer & { path: string; lastShownAt?: string | null; shownCount?: number }

function asKind(value: string): BuilderKind | null {
  return KINDS.includes(value as BuilderKind) ? (value as BuilderKind) : null
}

function readConfig(kind: BuilderKind, settings: CounterRow["settings"]): WidgetConfig {
  if (settings && settings.config && typeof settings.config === "object" && !Array.isArray(settings.config)) {
    return sanitizeConfig(settings.config, kind)
  }
  if (settings && typeof settings.search === "string") {
    return configFromSearch(settings.search, kind)
  }
  return sanitizeConfig(null, kind)
}

export async function insertTimer(userId: string | null, input: WidgetConfig): Promise<MadeTimer> {
  const kind = asKind(input.kind) ?? "countdown"
  const clean = sanitizeConfig({ ...input, kind }, kind)
  const name = clean.name.trim().slice(0, 80) || "Timer"
  clean.name = name
  const rows = await query<{ public_id: string }>(
    `insert into public.counters (user_id, kind, name, settings)
     values ($1, $2, $3, $4::jsonb)
     returning public_id::text`,
    [userId, kind, name, JSON.stringify({ config: clean })],
  )
  const publicId = rows[0].public_id
  return { publicId, kind, name, config: clean, path: timerPath(kind, publicId) }
}

export async function updateTimer(publicId: string, userId: string, input: WidgetConfig): Promise<MadeTimer | null> {
  if (!/^\d{1,18}$/.test(publicId) || !userId) return null
  const kind = asKind(input.kind) ?? "countdown"
  const clean = sanitizeConfig({ ...input, kind }, kind)
  const name = clean.name.trim().slice(0, 80) || "Timer"
  clean.name = name
  const rows = await query<{ public_id: string }>(
    `update public.counters
     set kind = $2, name = $3, settings = $4::jsonb, updated_at = now()
     where public_id = $1::bigint and user_id = $5
     returning public_id::text`,
    [publicId, kind, name, JSON.stringify({ config: clean }), userId],
  )
  const saved = rows[0]?.public_id
  if (!saved) return null
  return { publicId: saved, kind, name, config: clean, path: timerPath(kind, saved) }
}

export type PublishedTimer = StoredTimer & { userId: string | null; lifetime: boolean }

export async function findPublishedTimer(id: string): Promise<PublishedTimer | null> {
  if (!/^\d{1,18}$/.test(id)) return null
  const rows = await query<CounterRow & { user_id: string | null; lifetime: boolean }>(
    `select c.public_id::text, c.kind, c.name, c.settings, c.user_id::text, (u.lifetime_at is not null) as lifetime
     from public.counters c
     left join public.users u on u.id = c.user_id
     where c.public_id = $1::bigint`,
    [id],
  )
  const row = rows[0]
  if (!row) return null
  const kind = asKind(row.kind)
  if (!kind) return null
  const config = readConfig(kind, row.settings)
  return {
    publicId: row.public_id,
    kind,
    name: row.name || config.name,
    config,
    userId: row.user_id,
    lifetime: row.lifetime === true,
  }
}

export async function findTimer(id: string, userId: string): Promise<StoredTimer | null> {
  if (!/^\d{1,18}$/.test(id) || !userId) return null
  const rows = await query<CounterRow>(
    `select public_id::text, kind, name, settings
     from public.counters
     where public_id = $1::bigint and user_id = $2`,
    [id, userId],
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
    `select public_id::text, kind, name, settings, last_shown_at, shown_count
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
    return [
      {
        publicId: row.public_id,
        kind,
        name,
        config,
        path: timerPath(kind, row.public_id),
        lastShownAt: shownAt(row.last_shown_at),
        shownCount: shownCount(row.shown_count),
      },
    ]
  })
}

function shownAt(value: Date | string | null | undefined) {
  if (!value) return null
  const date = value instanceof Date ? value : new Date(value)
  return Number.isNaN(date.getTime()) ? null : date.toISOString()
}

function shownCount(value: string | number | null | undefined) {
  const count = Number(value ?? 0)
  return Number.isFinite(count) ? count : 0
}

export async function noteTimerShown(publicId: string) {
  if (!/^\d{1,18}$/.test(publicId)) return
  await query(
    `update public.counters
     set last_shown_at = now(), shown_count = shown_count + 1
     where public_id = $1::bigint`,
    [publicId],
  )
}

export async function userOwnsTimer(publicId: string, userId: string) {
  if (!/^\d{1,18}$/.test(publicId) || !userId) return false
  const rows = await query<{ ok: number }>(
    `select 1 as ok from public.counters where public_id = $1::bigint and user_id = $2 limit 1`,
    [publicId, userId],
  )
  return rows.length > 0
}

export async function deleteTimer(userId: string, id: string) {
  if (!/^\d{1,18}$/.test(id)) return
  await query(`delete from public.counters where public_id = $1::bigint and user_id = $2`, [id, userId])
}

export async function cloneTimer(userId: string, id: string): Promise<MadeTimer | null> {
  if (!/^\d{1,18}$/.test(id)) return null
  const rows = await query<CounterRow>(
    `select public_id::text, kind, name, settings
     from public.counters
     where public_id = $1::bigint and user_id = $2`,
    [id, userId],
  )
  const row = rows[0]
  if (!row) return null
  const kind = asKind(row.kind)
  if (!kind) return null
  const config = readConfig(kind, row.settings)
  const name = row.name || config.name
  config.name = `${name} copy`.trim().slice(0, 80) || "Timer"
  return insertTimer(userId, config)
}
