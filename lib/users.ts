import { createHash, randomBytes, scrypt, timingSafeEqual } from "crypto"
import { promisify } from "util"
import { ensureAdminSchema, isSeedAdmin } from "@/lib/admin"
import { query } from "@/lib/db"

const scryptAsync = promisify(scrypt)
const VERIFY_MS = 48 * 60 * 60 * 1000

export type Account = {
  id: string
  email: string
  password_hash: string
  name: string
  email_verified_at: Date | null
}

export async function hashPassword(password: string) {
  const salt = randomBytes(16).toString("base64url")
  const derived = (await scryptAsync(password, salt, 32)) as Buffer
  return `scrypt:${salt}:${derived.toString("base64url")}`
}

export async function verifyPassword(password: string, stored: string) {
  const [kind, salt, hash] = stored.split(":")
  if (kind !== "scrypt" || !salt || !hash) return false
  const derived = (await scryptAsync(password, salt, 32)) as Buffer
  const expected = Buffer.from(hash, "base64url")
  if (derived.length !== expected.length) return false
  return timingSafeEqual(derived, expected)
}

export function issueToken(lifetimeMs = VERIFY_MS) {
  const token = randomBytes(32).toString("base64url")
  const hash = createHash("sha256").update(token).digest("hex")
  return { token, hash, expires: new Date(Date.now() + lifetimeMs) }
}

export async function findUserByEmail(email: string) {
  const rows = await query<Account>(
    "select id, email, password_hash, name, email_verified_at from public.users where email = $1",
    [email],
  )
  return rows[0] ?? null
}

export async function insertUser(email: string, passwordHash: string, name: string, tokenHash: string, expires: Date) {
  await ensureAdminSchema()
  await query(
    `insert into public.users (email, password_hash, name, verify_token_hash, verify_token_expires_at, is_admin)
     values ($1, $2, $3, $4, $5, $6)`,
    [email, passwordHash, name, tokenHash, expires, isSeedAdmin(email)],
  )
}

export async function updateUnverifiedUser(id: string, passwordHash: string, name: string, tokenHash: string, expires: Date) {
  await query(
    `update public.users
     set password_hash = $2, name = $3, verify_token_hash = $4, verify_token_expires_at = $5, updated_at = now()
     where id = $1 and email_verified_at is null`,
    [id, passwordHash, name, tokenHash, expires],
  )
}

export async function refreshVerification(id: string, tokenHash: string, expires: Date) {
  await query(
    `update public.users
     set verify_token_hash = $2, verify_token_expires_at = $3, updated_at = now()
     where id = $1 and email_verified_at is null`,
    [id, tokenHash, expires],
  )
}

export async function confirmEmail(token: string) {
  const hash = createHash("sha256").update(token).digest("hex")
  const rows = await query<{ id: string }>(
    `update public.users
     set email_verified_at = now(), verify_token_hash = null, verify_token_expires_at = null, updated_at = now()
     where verify_token_hash = $1 and verify_token_expires_at > now() and email_verified_at is null
     returning id`,
    [hash],
  )
  return rows.length > 0
}

export async function storeResetToken(id: string, tokenHash: string, expires: Date) {
  await query(
    `update public.users
     set reset_token_hash = $2, reset_token_expires_at = $3, updated_at = now()
     where id = $1 and email_verified_at is not null`,
    [id, tokenHash, expires],
  )
}

export async function resetPasswordWithToken(token: string, passwordHash: string) {
  const hash = createHash("sha256").update(token).digest("hex")
  const rows = await query<{ id: string }>(
    `update public.users
     set password_hash = $2, reset_token_hash = null, reset_token_expires_at = null, updated_at = now()
     where reset_token_hash = $1 and reset_token_expires_at > now() and email_verified_at is not null
     returning id`,
    [hash, passwordHash],
  )
  return rows.length > 0
}

export function isUniqueEmail(error: unknown) {
  return typeof error === "object" && error !== null && "code" in error && error.code === "23505"
}
