function firstEnv(...names: string[]) {
  for (const name of names) {
    const value = process.env[name]
    if (typeof value === "string" && value.trim()) return value.trim()
  }
  return ""
}

export function adminPasswordRaw() {
  return firstEnv("ADMIN_PASSWORD", "RCE_ADMIN_PASSWORD")
}

export type AdminPasswordStatus = "ok" | "missing" | "too_short"

export function adminPasswordStatus(): AdminPasswordStatus {
  const value = adminPasswordRaw()
  if (!value) return "missing"
  if (value.length < 8) return "too_short"
  return "ok"
}

export function adminPasswordConfigured() {
  return adminPasswordStatus() === "ok"
}

export function supabaseUrlRaw() {
  return firstEnv("SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL")
}

export function supabaseKeyRaw() {
  return firstEnv(
    "SUPABASE_SERVICE_ROLE_KEY",
    "SUPABASE_SECRET_KEY",
    "SUPABASE_SERVICE_KEY",
  )
}

export type QuoteStoreStatus = "ok" | "missing_url" | "missing_key"

export function quoteStoreStatus(): QuoteStoreStatus {
  if (!supabaseUrlRaw()) return "missing_url"
  if (!supabaseKeyRaw()) return "missing_key"
  return "ok"
}

export function quoteStoreReady() {
  return quoteStoreStatus() === "ok"
}