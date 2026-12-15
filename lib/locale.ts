import { cookies } from "next/headers"
import type { Locale } from "./translations"

export async function getLocale(): Promise<Locale> {
  const cookieStore = await cookies()
  const locale = cookieStore.get("locale")?.value as Locale | undefined
  return locale || "fr"
}

export function getAlternateLocale(currentLocale: Locale): Locale {
  return currentLocale === "fr" ? "en" : "fr"
}
