import { randomInt } from "crypto"
import { query } from "@/lib/db"
import {
  configFromSearch,
  sanitizeConfig,
  timerPath,
  type BuilderKind,
  type WidgetConfig,
} from "@/lib/widget"

const KINDS: BuilderKind[] = ["countdown", "countup", "clock", "ticker"]
const LETTERS = "abcdefghijklmnopqrstuvwxyz"
const SLUG_LENGTHS = [5, 6, 7]

type CounterSettings = {
  search?: unknown
  config?: unknown
}

type CounterRow = {
  slug: string
  legacy_id?: string | null
  kind: string
  name: string
  settings: CounterSettings | null
  last_shown_at?: Date | string | null
  shown_count?: string | number | null
  click_count?: string | number | null
  created_at?: Date | string | null
  updated_at?: Date | string | null
  user_id?: string | null
  lifetime?: boolean
}

export type StoredTimer = {
  slug: string
  kind: BuilderKind
  name: string
  config: WidgetConfig
}

export type MadeTimer = StoredTimer & {
  path: string
  lastShownAt?: string | null
  shownCount?: number
  clickCount?: number
  createdAt?: string | null
  updatedAt?: string | null
}

export type WrittenTimer = MadeTimer & { legacyId: string | null }

type TimerKey = { sql: string }

let slugsReady: Promise<void> | null = null

function asKind(value: string): BuilderKind | null {
  return KINDS.includes(value as BuilderKind) ? (value as BuilderKind) : null
}

function makeSlug(length: number) {
  let slug = ""
  for (let i = 0; i < length; i++) slug += LETTERS[randomInt(LETTERS.length)]
  return slug
}

async function takeSlug<T>(write: (slug: string) => Promise<T | null>): Promise<T> {
  for (const length of SLUG_LENGTHS) {
    for (let attempt = 0; attempt < 8; attempt++) {
      try {
        const saved = await write(makeSlug(length))
        if (saved) return saved
      } catch (error) {
        if (!isUnique(error)) throw error
      }
    }
  }
  throw new Error("Could not save this timer.")
}

function isUnique(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && (error as { code?: string }).code === "23505"
}

function timerKey(value: string): TimerKey | null {
  if (/^[a-z]{5,7}$/.test(value)) return { sql: "slug = $1" }
  if (/^\d{1,18}$/.test(value)) return { sql: "public_id = $1::bigint and legacy_key" }
  return null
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

function storedFrom(row: CounterRow): StoredTimer | null {
  const kind = asKind(row.kind)
  if (!kind || !row.slug) return null
  const config = readConfig(kind, row.settings)
  return { slug: row.slug, kind, name: row.name || config.name, config }
}

async function migrateSlugs() {
  await query(`alter table public.counters add column if not exists slug text`)
  await query(`alter table public.counters add column if not exists legacy_key boolean not null default false`)
  await query(`alter table public.counters add column if not exists click_count bigint not null default 0`)
  await query(`update public.counters set legacy_key = true where slug is null`)
  await query(`create unique index if not exists counters_slug_key on public.counters (slug)`)
  for (;;) {
    const rows = await query<{ public_id: string }>(
      `select public_id::text from public.counters where slug is null limit 100`,
    )
    if (!rows.length) break
    for (const row of rows) {
      await takeSlug(async (slug) => {
        const saved = await query(
          `update public.counters set slug = $2 where public_id = $1::bigint and slug is null returning public_id`,
          [row.public_id, slug],
        )
        return saved.length ? saved : [{ filled: true }]
      })
    }
  }
  await query(`alter table public.counters alter column slug set not null`)
}

function ensureSlugs() {
  if (!slugsReady) {
    slugsReady = migrateSlugs().catch((error) => {
      slugsReady = null
      throw error
    })
  }
  return slugsReady
}

export async function insertTimer(userId: string | null, input: WidgetConfig): Promise<MadeTimer> {
  await ensureSlugs()
  const kind = asKind(input.kind) ?? "countdown"
  const clean = sanitizeConfig({ ...input, kind }, kind)
  const name = clean.name.trim().slice(0, 80) || "Timer"
  clean.name = name
  const saved = await takeSlug(async (slug) => {
    const rows = await query<{ slug: string }>(
      `insert into public.counters (user_id, kind, name, settings, slug)
       values ($1, $2, $3, $4::jsonb, $5)
       returning slug`,
      [userId, kind, name, JSON.stringify({ config: clean }), slug],
    )
    const made = rows[0]?.slug
    if (!made) return null
    return { slug: made, kind, name, config: clean, path: timerPath(kind, made) }
  })
  return saved
}

export async function updateTimer(slug: string, userId: string, input: WidgetConfig): Promise<WrittenTimer | null> {
  await ensureSlugs()
  const key = timerKey(slug)
  if (!key || !userId) return null
  const kind = asKind(input.kind) ?? "countdown"
  const clean = sanitizeConfig({ ...input, kind }, kind)
  const name = clean.name.trim().slice(0, 80) || "Timer"
  clean.name = name
  const rows = await query<{ slug: string; legacy_id: string | null }>(
    `update public.counters
     set kind = $2, name = $3, settings = $4::jsonb, updated_at = now()
     where ${key.sql} and user_id = $5
     returning slug, case when legacy_key then public_id::text else null end as legacy_id`,
    [slug, kind, name, JSON.stringify({ config: clean }), userId],
  )
  const saved = rows[0]
  if (!saved?.slug) return null
  return {
    slug: saved.slug,
    legacyId: saved.legacy_id,
    kind,
    name,
    config: clean,
    path: timerPath(kind, saved.slug),
  }
}

export type PublishedTimer = StoredTimer & {
  userId: string | null
  lifetime: boolean
  legacyId: string | null
}

export async function findPublishedTimer(id: string): Promise<PublishedTimer | null> {
  await ensureSlugs()
  const key = timerKey(id)
  if (!key) return null
  const rows = await query<CounterRow>(
    `select c.slug, c.kind, c.name, c.settings, c.user_id::text, (u.lifetime_at is not null) as lifetime,
            case when c.legacy_key then c.public_id::text else null end as legacy_id
     from public.counters c
     left join public.users u on u.id = c.user_id
     where c.${key.sql}`,
    [id],
  )
  const row = rows[0]
  const stored = row ? storedFrom(row) : null
  if (!row || !stored) return null
  return {
    ...stored,
    userId: row.user_id ?? null,
    lifetime: row.lifetime === true,
    legacyId: row.legacy_id ?? null,
  }
}

export async function findTimer(id: string, userId: string): Promise<StoredTimer | null> {
  await ensureSlugs()
  const key = timerKey(id)
  if (!key || !userId) return null
  const rows = await query<CounterRow>(
    `select slug, kind, name, settings
     from public.counters
     where ${key.sql} and user_id = $2`,
    [id, userId],
  )
  const row = rows[0]
  return row ? storedFrom(row) : null
}

export async function listTimers(userId: string): Promise<MadeTimer[]> {
  await ensureSlugs()
  const rows = await query<CounterRow>(
    `select slug, kind, name, settings, last_shown_at, shown_count, click_count, created_at, updated_at
     from public.counters
     where user_id = $1
       and kind in ('countdown', 'countup', 'clock', 'ticker')
     order by updated_at desc
     limit 100`,
    [userId],
  )
  return rows.flatMap((row) => {
    const stored = storedFrom(row)
    if (!stored) return []
    return [
      {
        ...stored,
        path: timerPath(stored.kind, stored.slug),
        lastShownAt: shownAt(row.last_shown_at),
        shownCount: shownCount(row.shown_count),
        clickCount: shownCount(row.click_count),
        createdAt: shownAt(row.created_at),
        updatedAt: shownAt(row.updated_at),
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

export async function noteTimerClicked(id: string) {
  await ensureSlugs()
  const key = timerKey(id)
  if (!key) return
  await query(
    `update public.counters
     set click_count = click_count + 1
     where ${key.sql}`,
    [id],
  )
}

export async function noteTimerShown(id: string) {
  await ensureSlugs()
  const key = timerKey(id)
  if (!key) return
  await query(
    `update public.counters
     set last_shown_at = now(), shown_count = shown_count + 1
     where ${key.sql}`,
    [id],
  )
}

export async function userOwnsTimer(id: string, userId: string) {
  await ensureSlugs()
  const key = timerKey(id)
  if (!key || !userId) return false
  const rows = await query<{ ok: number }>(
    `select 1 as ok from public.counters where ${key.sql} and user_id = $2 limit 1`,
    [id, userId],
  )
  return rows.length > 0
}

export async function deleteTimer(userId: string, id: string) {
  await ensureSlugs()
  const key = timerKey(id)
  if (!key || !userId) return null
  const rows = await query<{ slug: string; legacy_id: string | null }>(
    `delete from public.counters
     where ${key.sql} and user_id = $2
     returning slug, case when legacy_key then public_id::text else null end as legacy_id`,
    [id, userId],
  )
  const row = rows[0]
  if (!row?.slug) return null
  return { slug: row.slug, legacyId: row.legacy_id }
}

export async function cloneTimer(userId: string, id: string): Promise<MadeTimer | null> {
  await ensureSlugs()
  const key = timerKey(id)
  if (!key || !userId) return null
  const rows = await query<CounterRow>(
    `select slug, kind, name, settings
     from public.counters
     where ${key.sql} and user_id = $2`,
    [id, userId],
  )
  const stored = rows[0] ? storedFrom(rows[0]) : null
  if (!stored) return null
  const config = { ...stored.config, name: `${stored.name} copy`.trim().slice(0, 80) || "Timer" }
  return insertTimer(userId, config)
}
