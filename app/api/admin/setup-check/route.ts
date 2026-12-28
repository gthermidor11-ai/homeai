import { NextResponse } from "next/server"
import { adminPasswordStatus, quoteStoreStatus } from "@/lib/env-status"

export const dynamic = "force-dynamic"
export const runtime = "nodejs"

export async function GET() {
  const admin = adminPasswordStatus()
  const store = quoteStoreStatus()
  return NextResponse.json({
    adminPassword: admin,
    quoteStore: store,
    ready: admin === "ok" && store === "ok",
    vercelEnv: process.env.VERCEL_ENV ?? null,
    expectedNames: {
      adminPassword: ["ADMIN_PASSWORD", "RCE_ADMIN_PASSWORD"],
      supabaseUrl: ["SUPABASE_URL", "NEXT_PUBLIC_SUPABASE_URL"],
      supabaseKey: ["SUPABASE_SERVICE_ROLE_KEY", "SUPABASE_SECRET_KEY"],
    },
  })
}