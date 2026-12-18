export const visitSources = ["ads", "organic", "referral", "direct"] as const
export type VisitSource = (typeof visitSources)[number]

const AD_PARAMS = ["gclid", "gbraid", "wbraid", "msclkid", "fbclid", "gad_source"]
const PAID_MEDIUMS = new Set(["cpc", "ppc", "paid", "paidsearch", "paid_social", "display"])
const SEARCH_HOSTS = /(?:^|\.)(?:google|bing|duckduckgo|yahoo|ecosia|baidu)\./

export function classifyVisit(search: string, referrer: string): VisitSource {
  const params = new URLSearchParams(search.startsWith("?") ? search.slice(1) : search)
  const medium = (params.get("utm_medium") || "").toLowerCase()
  if (AD_PARAMS.some((key) => params.get(key)) || PAID_MEDIUMS.has(medium)) return "ads"

  let host = ""
  try {
    host = new URL(referrer).hostname.toLowerCase()
  } catch {
    host = ""
  }
  if (!host || host === "remplacementchauffeeau.ca" || host.endsWith(".remplacementchauffeeau.ca")) return "direct"
  if (SEARCH_HOSTS.test(host)) return "organic"
  return "referral"
}

export function asVisitSource(value: unknown): VisitSource {
  return typeof value === "string" && (visitSources as readonly string[]).includes(value)
    ? (value as VisitSource)
    : "direct"
}
