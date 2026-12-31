import { notFound, redirect } from "next/navigation"
import { query } from "@/lib/db"
import { currentSession } from "@/lib/session"
import { timerPath, type BuilderKind } from "@/lib/widget"

export const ADMIN_EMAIL = "87371@qq.com"

const KINDS = new Set(["countdown", "countup", "clock", "ticker", "stopwatch", "timer"])

let ready: Promise<void> | null = null

export function isSeedAdmin(email: string) {
  return email.trim().toLowerCase() === ADMIN_EMAIL
}

async function migrateAdminFlag() {
  await query(`alter table public.users add column if not exists is_admin boolean not null default false`)
  await query(`update public.users set is_admin = true where lower(email) = $1 and is_admin = false`, [ADMIN_EMAIL])
  await query(`create index if not exists counters_last_shown_at_idx on public.counters (last_shown_at desc nulls last)`)
}

export function ensureAdminSchema() {
  if (!ready) {
    ready = migrateAdminFlag().catch((error) => {
      ready = null
      throw error
    })
  }
  return ready
}

export async function requireAdmin() {
  await ensureAdminSchema()
  const session = await currentSession()
  if (!session) redirect("/accounts/login?next=/admin")
  const rows = await query<{ is_admin: boolean; email: string; name: string }>(
    "select is_admin, email, name from public.users where id = $1",
    [session.id],
  )
  const user = rows[0]
  if (!user?.is_admin) notFound()
  return { id: session.id, email: user.email, name: user.name || user.email }
}

export type AdminStats = {
  users: number
  verified: number
  lifetime: number
  usersWeek: number
  timers: number
  ownedTimers: number
  timersWeek: number
  shown: number
  clicks: number
  paidOrders: number
  pendingOrders: number
  paidCents: number
  kinds: { kind: string; total: number }[]
}

export async function adminStats(): Promise<AdminStats> {
  await ensureAdminSchema()
  const rows = await query<{
    users: number
    verified: number
    lifetime: number
    users_week: number
    timers: number
    owned_timers: number
    timers_week: number
    shown: string
    clicks: string
    paid_orders: number
    pending_orders: number
    paid_cents: number
  }>(
    `select
       (select count(*)::int from public.users) as users,
       (select count(*)::int from public.users where email_verified_at is not null) as verified,
       (select count(*)::int from public.users where lifetime_at is not null) as lifetime,
       (select count(*)::int from public.users where created_at > now() - interval '7 days') as users_week,
       (select count(*)::int from public.counters) as timers,
       (select count(*)::int from public.counters where user_id is not null) as owned_timers,
       (select count(*)::int from public.counters where created_at > now() - interval '7 days') as timers_week,
       (select coalesce(sum(shown_count), 0)::bigint from public.counters) as shown,
       (select coalesce(sum(click_count), 0)::bigint from public.counters) as clicks,
       (select count(*)::int from public.orders where status = 'paid') as paid_orders,
       (select count(*)::int from public.orders where status = 'pending') as pending_orders,
       (select coalesce(sum(amount_cents) filter (where status = 'paid'), 0)::int from public.orders) as paid_cents`,
  )
  const kinds = await query<{ kind: string; total: number }>(
    `select kind, count(*)::int as total from public.counters group by kind order by total desc, kind`,
  )
  const row = rows[0]
  return {
    users: row?.users ?? 0,
    verified: row?.verified ?? 0,
    lifetime: row?.lifetime ?? 0,
    usersWeek: row?.users_week ?? 0,
    timers: row?.timers ?? 0,
    ownedTimers: row?.owned_timers ?? 0,
    timersWeek: row?.timers_week ?? 0,
    shown: Number(row?.shown ?? 0),
    clicks: Number(row?.clicks ?? 0),
    paidOrders: row?.paid_orders ?? 0,
    pendingOrders: row?.pending_orders ?? 0,
    paidCents: row?.paid_cents ?? 0,
    kinds,
  }
}

export type AdminUser = {
  email: string
  name: string
  plan: string
  is_admin: boolean
  created_at: Date
  email_verified_at: Date | null
  lifetime_at: Date | null
  timers: number
  shown: string
  clicks: string
}

export async function listAdminUsers(q: string) {
  await ensureAdminSchema()
  const term = q.trim().slice(0, 80)
  return query<AdminUser>(
    `select u.email, u.name, u.plan, u.is_admin, u.created_at, u.email_verified_at, u.lifetime_at,
            count(c.id)::int as timers,
            coalesce(sum(c.shown_count), 0)::bigint as shown,
            coalesce(sum(c.click_count), 0)::bigint as clicks
     from public.users u
     left join public.counters c on c.user_id = u.id
     where $1 = '' or u.email ilike $2 escape '\\' or u.name ilike $2 escape '\\'
     group by u.id
     order by u.created_at desc
     limit 200`,
    [term, like(term)],
  )
}

export type AdminTimer = {
  slug: string
  kind: string
  name: string
  created_at: Date
  updated_at: Date
  shown_count: string
  click_count: string
  last_shown_at: Date | null
  email: string | null
}

export type AdminTimerSort = "created" | "last_shown"

export function parseAdminTimerSort(value: string | undefined): AdminTimerSort {
  return value === "last_shown" ? "last_shown" : "created"
}

export function parseAdminTimerDir(value: string | undefined): "asc" | "desc" {
  return value === "asc" ? "asc" : "desc"
}

export async function listAdminTimers(q: string, kind: string, sort: AdminTimerSort = "created", dir: "asc" | "desc" = "desc") {
  await ensureAdminSchema()
  const term = q.trim().slice(0, 80)
  const selected = KINDS.has(kind) ? kind : ""
  const column = sort === "last_shown" ? "c.last_shown_at" : "c.created_at"
  const direction = dir === "asc" ? "asc" : "desc"
  return query<AdminTimer>(
    `select c.slug, c.kind, c.name, c.created_at, c.updated_at, c.shown_count::bigint, c.click_count::bigint,
            c.last_shown_at, u.email
     from public.counters c
     left join public.users u on u.id = c.user_id
     where ($1 = '' or c.slug ilike $2 escape '\\' or c.name ilike $2 escape '\\' or coalesce(u.email, '') ilike $2 escape '\\')
       and ($3 = '' or c.kind = $3)
     order by ${column} ${direction} nulls last, c.created_at desc
     limit 200`,
    [term, like(term), selected],
  )
}

export type AdminOrder = {
  status: string
  amount_cents: number
  currency: string
  created_at: Date
  paid_at: Date | null
  refunded_at: Date | null
  email: string
}

export async function listAdminOrders() {
  await ensureAdminSchema()
  return query<AdminOrder>(
    `select o.status, o.amount_cents, o.currency, o.created_at, o.paid_at, o.refunded_at, u.email
     from public.orders o
     join public.users u on u.id = o.user_id
     order by o.created_at desc
     limit 100`,
  )
}

export function adminTimerPath(kind: string, slug: string) {
  if (kind === "countdown" || kind === "countup" || kind === "clock" || kind === "ticker") {
    return timerPath(kind as BuilderKind, slug)
  }
  return `/countdown/${slug}`
}

export function formatWhen(value: Date | string | null | undefined) {
  if (!value) return "—"
  const date = value instanceof Date ? value : new Date(value)
  if (Number.isNaN(date.getTime())) return "—"
  return new Intl.DateTimeFormat("zh-CN", {
    timeZone: "Asia/Shanghai",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).format(date)
}

export function formatMoney(cents: number, currency: string) {
  return new Intl.NumberFormat("en-US", { style: "currency", currency: currency || "usd" }).format(cents / 100)
}

function like(term: string) {
  return `%${term.replace(/[\\%_]/g, (char) => `\\${char}`)}%`
}
