"use server"

import { cookies } from "next/headers"
import type { Locale } from "@/lib/translations"

export async function setLocale(locale: Locale) {
  const cookieStore = await cookies()
  cookieStore.set("locale", locale, {
    maxAge: 365 * 24 * 60 * 60, // 1 year
    path: "/",
    sameSite: "lax",
  })
}
