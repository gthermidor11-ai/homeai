import { NextResponse } from "next/server"
import { Resend } from "resend"

function getResend() {
  return new Resend(process.env.RESEND_API_KEY)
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

    console.log("[v0] Checking API key:", process.env.RESEND_API_KEY ? "API key exists" : "API key missing")

    const body = await request.json()
    const { contactName, email, phone, companyName, details, sourceUrl, sourcePage } = body
    const resend = getResend()

    console.log("[v0] Attempting to send partner email for:", contactName, companyName, "from:", sourcePage || sourceUrl)

    const { data, error } = await resend.emails.send({
      from: "Formulaire Partenaire <onboarding@resend.dev>",
      to: ["inforemplacementchauffeeau@gmail.com"],
      replyTo: email,
      subject: `Nouvelle demande de partenariat - ${companyName || contactName}`,
      html: `
        <h2>Nouvelle demande de partenariat plombier</h2>
        
        <h3>Informations du contact</h3>
        <p><strong>Nom du contact:</strong> ${contactName}</p>
        <p><strong>Email:</strong> ${email}</p>
        <p><strong>Téléphone:</strong> ${phone}</p>
        <p><strong>Entreprise:</strong> ${companyName || "Non spécifiée"}</p>
        
        <h3>Détails</h3>
        ${details ? `<p>${details}</p>` : "<p>Aucun détail fourni</p>"}
        
        <hr />
        <h3>Source de la demande</h3>
        <p><strong>Page:</strong> ${sourcePage || "/partenaires"}</p>
        <p><strong>URL complète:</strong> <a href="${sourceUrl || "https://www.remplacementchauffeeau.ca/partenaires"}">${sourceUrl || "https://www.remplacementchauffeeau.ca/partenaires"}</a></p>
        
        <hr />
        <p style="color: #666; font-size: 12px;">Cette demande a été soumise via remplacementchauffeeau.ca</p>
      `,
    })

    if (error) {
      console.error("[v0] Resend error:", error)
      return NextResponse.json({ error: error.message || "Failed to send email", details: error }, { status: 500 })
    }

    console.log("[v0] Partner email sent successfully:", data)
    return NextResponse.json({ success: true, data })
  } catch (error) {
    console.error("[v0] API error:", error)
    return NextResponse.json(
      {
        error: error instanceof Error ? error.message : "Internal server error",
        details: error,
      },
      { status: 500 },
    )
  }
}
