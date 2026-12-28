import { createHmac, timingSafeEqual } from "node:crypto"
import { adminPasswordConfigured as passwordConfigured, adminPasswordRaw } from "./env-status.ts"

export const ADMIN_COOKIE = "rce_admin"
const MAX_AGE_SECONDS = 60 * 60 * 24 * 7

function password() {
  return adminPasswordRaw()
}

function sign(value: string, secret: string) {
  return createHmac("sha256", secret).update(value).digest("base64url")
}

export { passwordConfigured as adminPasswordConfigured }

export function passwordMatches(candidate: string) {
  const secret = password()
  if (!secret || !candidate) return false
  const left = Buffer.from(candidate)
  const right = Buffer.from(secret)
  if (left.length !== right.length) return false
  return timingSafeEqual(left, right)
}

export function createAdminSession() {
  const secret = password()
  if (!secret) return null
  const expires = String(Date.now() + MAX_AGE_SECONDS * 1000)
  return `${expires}.${sign(expires, secret)}`
}

export function adminSessionValid(cookie: string | undefined) {
  const secret = password()
  if (!secret || !cookie) return false
  const [expires, signature, extra] = cookie.split(".")
  if (!expires || !signature || extra !== undefined) return false
  if (!/^\d+$/.test(expires) || Number(expires) < Date.now()) return false
  const expected = Buffer.from(sign(expires, secret))
  const received = Buffer.from(signature)
  return expected.length === received.length && timingSafeEqual(expected, received)
}

export function adminCookie(value: string) {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : ""
  return `${ADMIN_COOKIE}=${value}; Path=/; HttpOnly; SameSite=Lax; Max-Age=${MAX_AGE_SECONDS}${secure}`
}

export function clearAdminCookie() {
  const secure = process.env.NODE_ENV === "production" ? "; Secure" : ""
  return `${ADMIN_COOKIE}=; Path=/; HttpOnly; SameSite=Lax; Max-Age=0${secure}`
}
