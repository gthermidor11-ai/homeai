import { NextResponse } from "next/server"
import { Resend } from "resend"
import { escapeText } from "@/lib/quote-email"

const EMAIL_PATTERN = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
}

function assertSameOriginMutation(request: Request) {
  const site = request.headers.get("sec-fetch-site")
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  return null
}

export async function POST(request: Request) {
  try {
    const forbidden = assertSameOriginMutation(request)
    if (forbidden) return forbidden

    if (!process.env.RESEND_API_KEY) {
      console.error("[v0] Partner email delivery unavailable: RESEND_API_KEY is not configured")
      return NextResponse.json({ error: "EMAIL_DELIVERY_UNAVAILABLE" }, { status: 503 })
    }

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== "object" || Array.isArray(body)) {
      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 })
    }

    const contactName = clean(body.contactName, 100)
    const email = clean(body.email, 254)
    const phone = clean(body.phone, 30)
    const companyName = clean(body.companyName, 150)
    const details = clean(body.details, 2000)
    const sourcePage = clean(body.sourcePage, 200)

    if (!contactName || !phone || !EMAIL_PATTERN.test(email)) {
      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 })
    }

    const { error } = await new Resend(process.env.RESEND_API_KEY).emails.send({
      from: "Formulaire Partenaire <noreply@remplacementchauffeeau.ca>",
      to: ["inforemplacementchauffeeau@gmail.com"],
      replyTo: email,
      subject: `Nouvelle demande de partenariat - ${companyName || contactName}`,
      html: `
        <h2>Nouvelle demande de partenariat plombier</h2>
        <h3>Informations du contact</h3>
        <p><strong>Nom du contact:</strong> ${escapeText(contactName)}</p>
        <p><strong>Email:</strong> ${escapeText(email)}</p>
        <p><strong>Téléphone:</strong> ${escapeText(phone)}</p>
        <p><strong>Entreprise:</strong> ${escapeText(companyName || "Non spécifiée")}</p>
        <h3>Détails</h3>
        <p>${escapeText(details || "Aucun détail fourni")}</p>
        <hr />
        <p><strong>Page:</strong> ${escapeText(sourcePage || "/partenaires")}</p>
        <p style="color:#666;font-size:12px;">Cette demande a été soumise via remplacementchauffeeau.ca</p>
      `,
    })

    if (error) {
      console.error("[v0] Partner email delivery failed:", error)
      return NextResponse.json({ error: "EMAIL_DELIVERY_FAILED" }, { status: 502 })
    }

    console.log("[v0] Partner email accepted by Resend")
    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Partner submission failed:", error)
    return NextResponse.json({ error: "REQUEST_FAILED" }, { status: 500 })
  }
}
