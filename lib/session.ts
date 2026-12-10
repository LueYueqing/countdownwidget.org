import { createHmac, timingSafeEqual } from "crypto"
import { io } from "next/cache"
import { cookies } from "next/headers"

export type Session = {
  id: string
  email: string
  name: string
}

const COOKIE = "cw-session"
const MAX_AGE = 60 * 60 * 24 * 30

type Payload = Session & { exp: number }

function secret() {
  return process.env.AUTH_SECRET || ""
}

export function signSession(session: Session) {
  const payload: Payload = { ...session, exp: Date.now() + MAX_AGE * 1000 }
  const body = Buffer.from(JSON.stringify(payload)).toString("base64url")
  const sig = createHmac("sha256", secret()).update(body).digest("base64url")
  return `${body}.${sig}`
}

export function readSessionToken(token: string | undefined): Session | null {
  if (!token || !secret()) return null
  const [body, sig] = token.split(".")
  if (!body || !sig) return null
  const expected = createHmac("sha256", secret()).update(body).digest("base64url")
  const actual = Buffer.from(sig)
  const wanted = Buffer.from(expected)
  if (actual.length !== wanted.length || !timingSafeEqual(actual, wanted)) return null
  try {
    const payload = JSON.parse(Buffer.from(body, "base64url").toString()) as Partial<Payload>
    if (!payload.id || !payload.email || !payload.exp || payload.exp < Date.now()) return null
    return { id: payload.id, email: payload.email, name: payload.name || payload.email }
  } catch {
    return null
  }
}

export async function currentSession() {
  const cookieStore = await cookies()
  const token = cookieStore.get(COOKIE)?.value
  if (!token) return null
  await io()
  return readSessionToken(token)
}

export async function setSessionCookie(session: Session) {
  const cookieStore = await cookies()
  cookieStore.set(COOKIE, signSession(session), {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  })
}

export async function clearSessionCookie() {
  const cookieStore = await cookies()
  cookieStore.delete(COOKIE)
}
