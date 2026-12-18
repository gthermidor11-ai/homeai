"use client"

import { useEffect } from "react"
import { classifyVisit, type VisitSource } from "@/lib/visit-source"

const SOURCE_COOKIE = "rce_src"
const STEPS_COOKIE = "rce_steps"

function readCookie(name: string) {
  if (typeof document === "undefined") return ""
  const match = document.cookie.match(new RegExp(`(?:^|; )${name}=([^;]*)`))
  return match ? decodeURIComponent(match[1]) : ""
}

function writeCookie(name: string, value: string, maxAgeSeconds?: number) {
  const maxAge = maxAgeSeconds === undefined ? "" : `; Max-Age=${maxAgeSeconds}`
  const secure = window.location.protocol === "https:" ? "; Secure" : ""
  document.cookie = `${name}=${encodeURIComponent(value)}; Path=/; SameSite=Lax${maxAge}${secure}`
}

export function readVisitSource(): VisitSource {
  const saved = readCookie(SOURCE_COOKIE)
  if (saved === "ads" || saved === "organic" || saved === "referral" || saved === "direct") return saved
  return "direct"
}

export function markFormStep(step: number) {
  const id = String(step)
  const seen = new Set(readCookie(STEPS_COOKIE).split(".").filter(Boolean))
  if (seen.has(id)) return false
  seen.add(id)
  writeCookie(STEPS_COOKIE, [...seen].join("."))
  return true
}

export default function VisitTracker() {
  useEffect(() => {
    if (readCookie(SOURCE_COOKIE)) return
    const source = classifyVisit(window.location.search, document.referrer)
    writeCookie(SOURCE_COOKIE, source, 60 * 60 * 24 * 30)
  }, [])
  return null
}
