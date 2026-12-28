import { readOpenToken, recordQuoteEvent } from "@/lib/quote-track"

const PIXEL = Buffer.from("R0lGODlhAQABAIAAAAAAAP///ywAAAAAAQABAAACAUwAOw==", "base64")

export async function GET(request: Request) {
  const token = new URL(request.url).searchParams.get("t")
  const quote = readOpenToken(token)
  if (quote) {
    await recordQuoteEvent({
      action: "quote_opened",
      quoteNumber: quote.quoteNumber,
      issuer: quote.issuer,
      pageUrl: "https://www.remplacementchauffeeau.ca/soumission",
      detail: "email",
    })
  }
  return new Response(PIXEL, {
    headers: {
      "Content-Type": "image/gif",
      "Cache-Control": "no-store, max-age=0",
    },
  })
}
