import { NextResponse } from "next/server"
import { verifyAcceptToken } from "@/lib/quote-accept"
import { quoteActions, recordQuoteEvent, type QuoteAction } from "@/lib/quote-track"

const CLIENT_ACTIONS = new Set<QuoteAction>(["address_started", "accept_clicked", "contact_clicked"])

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site")
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }

  const body = await request.json().catch(() => null)
  const action = body?.action
  if (typeof action !== "string" || !CLIENT_ACTIONS.has(action as QuoteAction) || !quoteActions.includes(action as QuoteAction)) {
    return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 })
  }

  const result = verifyAcceptToken(body?.token)
  if (!result.ok) {
    return NextResponse.json({ error: "INVALID_TOKEN" }, { status: 400 })
  }

  const quote = result.quote
  await recordQuoteEvent({
    action: action as QuoteAction,
    quoteNumber: quote.quoteNumber,
    issuer: quote.issuer === "site" ? "site" : "bluemoon",
    name: quote.name,
    email: quote.email,
    phone: quote.phone,
    city: quote.city,
    pageUrl: "https://www.remplacementchauffeeau.ca/soumission/accepter",
    total: quote.total,
  })
  return NextResponse.json({ success: true })
}
