import { createHmac, timingSafeEqual } from "node:crypto"

const SITE_URL = "https://www.remplacementchauffeeau.ca"

export const QUOTE_EVENT_CATEGORY = "rce_quote"

export const quoteActions = [
  "lead_saved",
  "quote_scheduled",
  "quote_opened",
  "accept_page",
  "address_started",
  "accept_clicked",
  "accept_failed",
  "accept_ok",
  "contact_clicked",
] as const

export type QuoteAction = (typeof quoteActions)[number]
export type QuoteIssuer = "site" | "bluemoon"

export interface QuoteEventInput {
  action: QuoteAction
  pageUrl?: string
  quoteNumber?: string
  issuer?: QuoteIssuer
  name?: string
  email?: string
  phone?: string
  city?: string
  source?: string
  capacity?: string
  detail?: string
}

function storeConfig() {
  const url = (process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/$/, "")
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.SUPABASE_SECRET_KEY || ""
  if (!url || !key) return null
  return { url, key }
}

function signingKey() {
  const base = process.env.RESEND_API_KEY
  if (!base) return null
  return createHmac("sha256", base).update("quote-open-v1").digest()
}

function sign(payload: string, key: Buffer) {
  return createHmac("sha256", key).update(payload).digest("base64url")
}

export function openPixelUrl(quoteNumber: string, issuer: QuoteIssuer) {
  const key = signingKey()
  if (!key) return ""
  const payload = Buffer.from(JSON.stringify({ quoteNumber, issuer })).toString("base64url")
  const token = `${payload}.${sign(payload, key)}`
  return `${SITE_URL}/api/quote-open?t=${encodeURIComponent(token)}`
}

export function readOpenToken(token: unknown): { quoteNumber: string; issuer: QuoteIssuer } | null {
  const key = signingKey()
  if (!key || typeof token !== "string" || token.length > 500) return null
  const [payload, signature, extra] = token.split(".")
  if (!payload || !signature || extra !== undefined) return null
  const expected = Buffer.from(sign(payload, key))
  const received = Buffer.from(signature)
  if (expected.length !== received.length || !timingSafeEqual(expected, received)) return null
  try {
    const data = JSON.parse(Buffer.from(payload, "base64url").toString("utf8")) as { quoteNumber?: unknown; issuer?: unknown }
    if (typeof data.quoteNumber !== "string" || (data.issuer !== "site" && data.issuer !== "bluemoon")) return null
    return { quoteNumber: data.quoteNumber, issuer: data.issuer }
  } catch {
    return null
  }
}

export async function recordQuoteEvent(event: QuoteEventInput) {
  const store = storeConfig()
  if (!store) return false
  const metadata = {
    quoteNumber: event.quoteNumber || "",
    issuer: event.issuer || "",
    name: event.name || "",
    email: event.email || "",
    phone: event.phone || "",
    city: event.city || "",
    source: event.source || "",
    capacity: event.capacity || "",
    detail: event.detail || "",
  }
  try {
    const response = await fetch(`${store.url}/rest/v1/site_events`, {
      method: "POST",
      headers: {
        apikey: store.key,
        Authorization: `Bearer ${store.key}`,
        "Content-Type": "application/json",
        Prefer: "return=minimal",
      },
      body: JSON.stringify({
        category: QUOTE_EVENT_CATEGORY,
        action: event.action,
        page_url: event.pageUrl || SITE_URL,
        metadata,
      }),
    })
    if (!response.ok) {
      console.error("[quote-track] store failed", response.status)
      return false
    }
    return true
  } catch (error) {
    console.error("[quote-track] store failed", error)
    return false
  }
}

export interface StoredQuoteEvent {
  id: string
  action: string
  page_url: string | null
  created_at: string
  metadata: Record<string, string> | null
}

export async function listQuoteEvents(limit = 400): Promise<StoredQuoteEvent[]> {
  const store = storeConfig()
  if (!store) return []
  const params = new URLSearchParams({
    category: `eq.${QUOTE_EVENT_CATEGORY}`,
    select: "id,action,page_url,created_at,metadata",
    order: "created_at.desc",
    limit: String(limit),
  })
  const response = await fetch(`${store.url}/rest/v1/site_events?${params}`, {
    headers: {
      apikey: store.key,
      Authorization: `Bearer ${store.key}`,
    },
    cache: "no-store",
  })
  if (!response.ok) {
    console.error("[quote-track] read failed", response.status)
    return []
  }
  return (await response.json()) as StoredQuoteEvent[]
}

export function quoteStoreReady() {
  return storeConfig() !== null
}
