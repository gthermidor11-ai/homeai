import { createHmac, timingSafeEqual } from "node:crypto"

export const SITE_URL = "https://www.remplacementchauffeeau.ca"
export const QUOTE_VALIDITY_DAYS = 30

export interface AcceptedQuote {
  quoteNumber: string
  name: string
  email: string
  phone: string
  city: string
  service: string
  description: string
  total: number
  issuedAt: number
  issuer?: "site"
}

// No dedicated secret is configured, so the signing key is derived from the Resend key.
function signingKey() {
  const base = process.env.RESEND_API_KEY
  if (!base) return null
  return createHmac("sha256", base).update("quote-accept-v1").digest()
}

function sign(payload: string, key: Buffer) {
  return createHmac("sha256", key).update(payload).digest("base64url")
}

export function createAcceptToken(quote: AcceptedQuote) {
  const key = signingKey()
  if (!key) return null
  const payload = Buffer.from(JSON.stringify(quote)).toString("base64url")
  return `${payload}.${sign(payload, key)}`
}

export function acceptUrl(token: string) {
  return `${SITE_URL}/soumission/accepter?t=${encodeURIComponent(token)}`
}

export type TokenResult =
  | { ok: true; quote: AcceptedQuote }
  | { ok: false; reason: "invalid" | "expired" }

export function verifyAcceptToken(token: unknown, now = Date.now()): TokenResult {
  const key = signingKey()
  if (!key || typeof token !== "string" || token.length > 4000) return { ok: false, reason: "invalid" }

  const [payload, signature, extra] = token.split(".")
  if (!payload || !signature || extra !== undefined) return { ok: false, reason: "invalid" }

  const expected = Buffer.from(sign(payload, key))
  const received = Buffer.from(signature)
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) {
    return { ok: false, reason: "invalid" }
  }

  try {
    const quote = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as AcceptedQuote
    const strings = [quote.quoteNumber, quote.name, quote.email, quote.phone, quote.city, quote.service, quote.description]
    if (!strings.every((value) => typeof value === "string") || !Number.isFinite(quote.total) || !Number.isFinite(quote.issuedAt)) {
      return { ok: false, reason: "invalid" }
    }
    if (quote.issuer !== undefined && quote.issuer !== "site") return { ok: false, reason: "invalid" }
    if (now - quote.issuedAt > QUOTE_VALIDITY_DAYS * 24 * 60 * 60 * 1000) return { ok: false, reason: "expired" }
    return { ok: true, quote }
  } catch {
    return { ok: false, reason: "invalid" }
  }
}
