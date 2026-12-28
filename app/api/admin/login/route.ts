import { NextResponse } from "next/server"
import { adminCookie, adminPasswordConfigured, createAdminSession, passwordMatches } from "@/lib/admin-auth"

const attempts = new Map<string, number[]>()

function tooMany(request: Request) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown"
  const now = Date.now()
  const recent = (attempts.get(ip) ?? []).filter((time) => now - time < 15 * 60 * 1000)
  if (recent.length >= 8) {
    attempts.set(ip, recent)
    return true
  }
  attempts.set(ip, [...recent, now])
  return false
}

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site")
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  if (!adminPasswordConfigured()) {
    return NextResponse.json({ error: "NOT_CONFIGURED" }, { status: 503 })
  }
  if (tooMany(request)) {
    return NextResponse.json({ error: "RATE_LIMITED" }, { status: 429 })
  }

  const body = await request.json().catch(() => null)
  const candidate = typeof body?.password === "string" ? body.password : ""
  if (!passwordMatches(candidate)) {
    return NextResponse.json({ error: "INVALID" }, { status: 401 })
  }

  const session = createAdminSession()
  if (!session) return NextResponse.json({ error: "NOT_CONFIGURED" }, { status: 503 })
  const response = NextResponse.json({ success: true })
  response.headers.set("Set-Cookie", adminCookie(session))
  return response
}
