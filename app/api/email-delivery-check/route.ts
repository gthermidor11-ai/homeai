import { NextResponse } from "next/server"
import { Resend } from "resend"

export async function POST() {
  if (process.env.NODE_ENV === "production") {
    return NextResponse.json({ error: "NOT_FOUND" }, { status: 404 })
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ error: "EMAIL_DELIVERY_UNAVAILABLE" }, { status: 503 })
  }

  try {
    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Form Delivery Check <noreply@remplacementchauffeeau.ca>",
      to: ["delivered@resend.dev"],
      subject: "Form email delivery check",
      text: "Resend accepted the delivery check. This is a simulator recipient; no customer is contacted.",
    })

    if (error) {
      console.error("[v0] Resend delivery check failed:", error)
      return NextResponse.json({ error: "EMAIL_DELIVERY_FAILED" }, { status: 502 })
    }

    return NextResponse.json({ success: true, destination: "Resend simulator" })
  } catch (error) {
    console.error("[v0] Resend delivery check failed:", error)
    return NextResponse.json({ error: "EMAIL_DELIVERY_FAILED" }, { status: 502 })
  }
}
