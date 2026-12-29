import { NextResponse } from "next/server"
import { Resend } from "resend"
import { escapeText } from "@/lib/quote-email"
import { verifyAcceptToken } from "@/lib/quote-accept"
import { recordQuoteEvent } from "@/lib/quote-track"

const NOTIFY_EMAIL = "chauffeeausos@gmail.com"
const MAX_TRACKED = 2000

// Per-instance memory: stops repeat clicks from re-sending, but is not shared across serverless instances.
const accepted = new Set<string>()
const attempts = new Map<string, number[]>()

function tooManyAttempts(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || request.headers.get("x-real-ip") || "unknown"
  const now = Date.now()
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < 10 * 60 * 1000)
  if (attempts.size > MAX_TRACKED) attempts.clear()
  if (recent.length >= 10) {
    attempts.set(ip, recent)
    return true
  }
  attempts.set(ip, [...recent, now])
  return false
}

interface WorkAddress {
  street: string
  unit: string
  city: string
  postalCode: string
}

const POSTAL_CODE = /^[A-Za-z]\d[A-Za-z][ -]?\d[A-Za-z]\d$/

function parseAddress(value: unknown): WorkAddress | null {
  if (!value || typeof value !== "object") return null
  const { street, unit, city, postalCode } = value as Record<string, unknown>
  if (typeof street !== "string" || typeof city !== "string" || typeof postalCode !== "string") return null
  if (unit !== undefined && typeof unit !== "string") return null

  const clean = (text: string) => text.replace(/[\r\n\t]+/g, " ").trim()
  const address = {
    street: clean(street),
    unit: clean(unit ?? ""),
    city: clean(city),
    postalCode: clean(postalCode).toUpperCase(),
  }

  if (address.street.length < 3 || address.street.length > 120 || !/\d/.test(address.street)) return null
  if (address.unit.length > 40) return null
  if (address.city.length < 2 || address.city.length > 80) return null
  if (!POSTAL_CODE.test(address.postalCode)) return null
  address.postalCode = address.postalCode.replace(/[ -]/g, "").replace(/^(.{3})(.{3})$/, "$1 $2")
  return address
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site")
  if (site && site !== "same-origin") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  if (tooManyAttempts(request)) {
    return NextResponse.json({ error: "RATE_LIMITED" }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const result = verifyAcceptToken(body?.token)
  if (!result.ok) {
    return NextResponse.json({ error: result.reason === "expired" ? "EXPIRED" : "INVALID_TOKEN" }, { status: 400 })
  }

  const address = parseAddress(body?.address)
  if (!address) {
    await recordQuoteEvent({
      action: "accept_failed",
      quoteNumber: result.quote.quoteNumber,
      issuer: result.quote.issuer === "site" ? "site" : "bluemoon",
      name: result.quote.name,
      email: result.quote.email,
      city: result.quote.city,
      detail: "INVALID_ADDRESS",
    })
    return NextResponse.json({ error: "INVALID_ADDRESS" }, { status: 400 })
  }

  const { quote } = result
  if (accepted.has(quote.quoteNumber)) {
    return NextResponse.json({ success: true, alreadyAccepted: true })
  }

  const total = quote.total.toLocaleString("fr-CA", { style: "currency", currency: "CAD" })
  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Soumissions <noreply@remplacementchauffeeau.ca>",
      to: [NOTIFY_EMAIL],
      replyTo: quote.email,
      subject: `Soumission acceptée (${quote.issuer === "site" ? "RemplacementChauffeEau.ca" : "Bluemoon Plumbing"}) — ${quote.quoteNumber} — ${quote.name} — ${quote.city}`,
      html: `
        <h2>Soumission acceptée</h2>
        <p>Le client a cliqué sur « Accepter la soumission » ${escapeText(quote.quoteNumber)} (${quote.issuer === "site" ? "soumission A. O. Smith de RemplacementChauffeEau.ca" : "soumission Bluemoon Plumbing"}).</p>
        <h3>Client</h3>
        <p><strong>Nom:</strong> ${escapeText(quote.name)}</p>
        <p><strong>Courriel:</strong> ${escapeText(quote.email)}</p>
        <p><strong>Téléphone:</strong> ${escapeText(quote.phone)}</p>
        <p><strong>Ville (demande):</strong> ${escapeText(quote.city)}</p>
        <h3>Adresse exacte des travaux</h3>
        <p>${escapeText(address.street)}${address.unit ? `, unité ${escapeText(address.unit)}` : ""}<br />${escapeText(address.city)}, ${escapeText(address.postalCode)}</p>
        <h3>Soumission</h3>
        <p><strong>Service:</strong> ${escapeText(quote.service)}${quote.description ? ` — ${escapeText(quote.description)}` : ""}</p>
        <p><strong>Total avant taxes:</strong> ${escapeText(total)}</p>
        <p><strong>Envoyée le:</strong> ${escapeText(new Date(quote.issuedAt).toLocaleString("fr-CA", { timeZone: "America/Toronto" }))}</p>
        <hr />
        <p style="color:#666;font-size:12px;">Répondez à ce courriel pour écrire directement au client.</p>
      `,
    })
    if (error) throw new Error(error.message)
  } catch (error) {
    console.error("[v0] Quote acceptance email failed:", error)
    return NextResponse.json({ error: "REQUEST_FAILED" }, { status: 500 })
  }

  if (accepted.size > MAX_TRACKED) accepted.clear()
  accepted.add(quote.quoteNumber)
  await recordQuoteEvent({
    action: "accept_ok",
    quoteNumber: quote.quoteNumber,
    issuer: quote.issuer === "site" ? "site" : "bluemoon",
    name: quote.name,
    email: quote.email,
    phone: quote.phone,
    city: address.city,
    detail: address.postalCode,
    total: quote.total,
  })
  return NextResponse.json({ success: true })
}
