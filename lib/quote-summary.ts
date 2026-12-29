import type { StoredQuoteEvent } from "./quote-track.ts"
import { quoteUnitPrice } from "./quote-prices.ts"

export type QuoteStatus = "accepted" | "address_started" | "accept_page" | "opened" | "sent" | "no_quote"

export interface QuoteSummary {
  key: string
  quoteNumber: string
  issuer: "" | "site" | "bluemoon"
  name: string
  email: string
  phone: string
  city: string
  capacity: string
  service: string
  quantity: number | null
  unitPrice: number | null
  total: number | null
  sentAt: string | null
  openedAt: string | null
  openCount: number
  acceptPageAt: string | null
  addressStartedAt: string | null
  acceptedAt: string | null
  lastEventAt: string
  status: QuoteStatus
  statusAt: string | null
}

export const QUOTE_STATUS_LABELS: Record<QuoteStatus, string> = {
  accepted: "Acceptée",
  address_started: "Adresse remplie",
  accept_page: "Page Accepter ouverte",
  opened: "Courriel ouvert",
  sent: "Envoyée",
  no_quote: "Non envoyée",
}

function groupKey(metadata: Record<string, string>) {
  const quoteNumber = (metadata.quoteNumber || "").trim()
  if (quoteNumber) return `quote:${quoteNumber}`
  const email = (metadata.email || "").trim().toLowerCase()
  if (email) return `email:${email}`
  return null
}

function toAmount(value: string | undefined) {
  if (!value) return null
  const parsed = Number(value)
  return Number.isFinite(parsed) && parsed > 0 ? parsed : null
}

function withPrice(row: Omit<QuoteSummary, "status" | "statusAt">) {
  // Older events did not store the price, so fall back to the unit price tied to the issuer and capacity.
  const unitPrice = row.unitPrice ?? (row.issuer ? quoteUnitPrice(row.issuer, row.capacity) : null)
  const total = row.total ?? (unitPrice !== null && row.quantity !== null ? unitPrice * row.quantity : null)
  return { ...row, unitPrice, total }
}

function withStatus(row: Omit<QuoteSummary, "status" | "statusAt">): QuoteSummary {
  if (row.acceptedAt) return { ...row, status: "accepted", statusAt: row.acceptedAt }
  if (row.addressStartedAt) return { ...row, status: "address_started", statusAt: row.addressStartedAt }
  if (row.acceptPageAt) return { ...row, status: "accept_page", statusAt: row.acceptPageAt }
  if (row.openedAt) return { ...row, status: "opened", statusAt: row.openedAt }
  if (row.sentAt) return { ...row, status: "sent", statusAt: row.sentAt }
  return { ...row, status: "no_quote", statusAt: null }
}

export function summarizeQuotes(events: StoredQuoteEvent[]): QuoteSummary[] {
  const rows = new Map<string, Omit<QuoteSummary, "status" | "statusAt">>()
  const chronological = [...events].sort((a, b) => a.created_at.localeCompare(b.created_at))

  for (const event of chronological) {
    const metadata = event.metadata || {}
    const key = groupKey(metadata)
    if (!key) continue

    let row = rows.get(key)
    if (!row) {
      row = {
        key,
        quoteNumber: "",
        issuer: "",
        name: "",
        email: "",
        phone: "",
        city: "",
        capacity: "",
        service: "",
        quantity: null,
        unitPrice: null,
        total: null,
        sentAt: null,
        openedAt: null,
        openCount: 0,
        acceptPageAt: null,
        addressStartedAt: null,
        acceptedAt: null,
        lastEventAt: event.created_at,
      }
      rows.set(key, row)
    }

    row.quoteNumber ||= metadata.quoteNumber || ""
    if (!row.issuer && (metadata.issuer === "site" || metadata.issuer === "bluemoon")) row.issuer = metadata.issuer
    row.name ||= metadata.name || ""
    row.email ||= metadata.email || ""
    row.phone ||= metadata.phone || ""
    row.city ||= metadata.city || ""
    row.capacity ||= metadata.capacity || ""
    row.quantity ??= toAmount(metadata.quantity)
    row.unitPrice ??= toAmount(metadata.unitPrice)
    row.total ??= toAmount(metadata.total)
    if (event.action === "lead_saved" && metadata.detail) row.service ||= metadata.detail
    if (event.created_at > row.lastEventAt) row.lastEventAt = event.created_at

    if (event.action === "quote_scheduled") row.sentAt ||= event.created_at
    if (event.action === "quote_opened") {
      row.openCount += 1
      row.openedAt ||= event.created_at
    }
    if (event.action === "accept_page") row.acceptPageAt ||= event.created_at
    if (event.action === "address_started") row.addressStartedAt ||= event.created_at
    if (event.action === "accept_ok") row.acceptedAt ||= event.created_at
  }

  return [...rows.values()]
    .map(withPrice)
    .map(withStatus)
    .sort((a, b) => b.lastEventAt.localeCompare(a.lastEventAt))
}
