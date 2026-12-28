import { NextResponse } from "next/server"
import { clearAdminCookie } from "@/lib/admin-auth"

export async function POST(request: Request) {
  const site = request.headers.get("sec-fetch-site")
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  const response = NextResponse.json({ success: true })
  response.headers.set("Set-Cookie", clearAdminCookie())
  return response
}
