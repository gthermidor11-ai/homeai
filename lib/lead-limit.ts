interface Rule {
  limit: number
  windowMs: number
}

const IP_RULE: Rule = { limit: 5, windowMs: 10 * 60 * 1000 }
const EMAIL_RULE: Rule = { limit: 3, windowMs: 60 * 60 * 1000 }
const MAX_TRACKED_KEYS = 5000

// Per-instance memory: this slows down floods but is not shared across serverless instances.
const hits = new Map<string, number[]>()

function prune(now: number) {
  if (hits.size < MAX_TRACKED_KEYS) return
  for (const [key, times] of hits) {
    if (times.every((time) => now - time > EMAIL_RULE.windowMs)) hits.delete(key)
  }
  if (hits.size >= MAX_TRACKED_KEYS) hits.clear()
}

function isLimited(key: string, rule: Rule, now: number) {
  const recent = (hits.get(key) ?? []).filter((time) => now - time < rule.windowMs)
  hits.set(key, recent)
  return recent.length >= rule.limit
}

function record(key: string, now: number) {
  hits.get(key)?.push(now)
}

function clientIp(request: Request) {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim()
  return forwarded || request.headers.get("x-real-ip") || "unknown"
}

export function allowLead(request: Request, email: string) {
  const now = Date.now()
  prune(now)
  const ipKey = `ip:${clientIp(request)}`
  const emailKey = `email:${email.trim().toLowerCase()}`

  if (isLimited(ipKey, IP_RULE, now) || isLimited(emailKey, EMAIL_RULE, now)) return false

  record(ipKey, now)
  record(emailKey, now)
  return true
}
