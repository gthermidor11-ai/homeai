export const SITE_QUOTE_PRICES: Record<string, number> = { "40 Gal": 1499, "60 Gal": 1569 }
export const BLUEMOON_QUOTE_PRICES: Record<string, number> = { "40 Gal": 1515, "60 Gal": 1615 }

export function quoteUnitPrice(issuer: "site" | "bluemoon", capacity: string): number | null {
  const table = issuer === "site" ? SITE_QUOTE_PRICES : BLUEMOON_QUOTE_PRICES
  const price = table[capacity.trim()]
  return typeof price === "number" ? price : null
}
