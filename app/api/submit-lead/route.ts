import { renderQuote } from "@/lib/quote-email"
import { NextResponse } from "next/server"
import { Resend } from "resend"
import { track } from "@vercel/analytics/server"
import { translations } from "@/lib/translations"
import { asVisitSource } from "@/lib/visit-source"

function getResend() {
  return new Resend(process.env.RESEND_API_KEY)
}

function getPrice(capacity: string, quantity: string): { unitPrice: number; label: string } {
  const qty = parseInt(quantity || "1", 10) || 1
  const is60gal = capacity?.includes("60") || capacity?.toLowerCase().includes("60")
  const unitPrice = is60gal ? 1615 : 1515
  return { unitPrice, label: `${unitPrice} $` }
}

function isRepairRequest(workType: string | undefined) {
  return workType === "Réparation" || workType === "Repair"
}

function assertSameOriginMutation(request: Request) {
  const site = request.headers.get("sec-fetch-site")
  if (site && site !== "same-origin" && site !== "none") {
    return NextResponse.json({ error: "Forbidden" }, { status: 403 })
  }
  return null
}

function generateQuoteNumber() {
  return `RC-${Date.now().toString().slice(-6)}`
}

export async function POST(request: Request) {
  try {
    const forbidden = assertSameOriginMutation(request)
    if (forbidden) return forbidden

    const body = await request.json()
    const { name, email, phone, city, postalCode, workType, quantity, brand, capacity, timeline, details, sourceUrl, sourcePage, source } = body
    const visitSource = asVisitSource(source)
    const resend = getResend()
    const repairOnly = isRepairRequest(workType)

    const { unitPrice } = getPrice(capacity, quantity)
    const qty = parseInt(quantity || "1", 10) || 1
    const totalBeforeApplicableTaxes = unitPrice * qty
    const quoteNumber = generateQuoteNumber()

    const capacityLabel = capacity || "Non spécifiée"
    const brandLabel = brand || "Non spécifiée"
    // Older forms may still submit "Installation" or "Urgence".
    const service = workType === "Nouvelle installation" || workType === "Remplacement" || workType === "Réparation"
      ? workType
      : "Installation"
    // Repairs require an individual assessment, not a flat installation quote.
    const quoteHtml = repairOnly ? null : renderQuote({
      name, email, phone, city, postalCode, brand, capacity, timeline, details,
      service: workType === "Urgence" ? "Installation urgente" : service,
      quoteNumber, qty, unitPrice,
    })

    // Send immediate admin notification
    try {
      await resend.emails.send({
        from: "Formulaire Client <noreply@remplacementchauffeeau.ca>",
        to: ["chauffeeausos@gmail.com"],
        replyTo: email,
        subject: `Nouvelle demande - ${name} - ${city} - ${capacityLabel}`,
        html: `
          <h2>Nouvelle demande de soumission</h2>
          <h3>Client</h3>
          <p><strong>Nom:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Téléphone:</strong> ${phone}</p>
          <p><strong>Ville:</strong> ${city}</p>
          ${postalCode ? `<p><strong>Code Postal:</strong> ${postalCode}</p>` : ""}
          <h3>Projet</h3>
          <p><strong>Service:</strong> ${workType}</p>
          <p><strong>Quantité:</strong> ${quantity || "1"}</p>
          <p><strong>Capacité:</strong> ${capacityLabel}</p>
          <p><strong>Marque:</strong> ${brandLabel}</p>
          <p><strong>Échéancier:</strong> ${timeline || "Non spécifié"}</p>
          ${details ? `<p><strong>Notes:</strong> ${details}</p>` : ""}
          <hr />
          <p style="color:#666;font-size:12px;">Page: ${sourcePage || "/"}</p>
          <p style="color:#666;font-size:12px;">Trafic: ${visitSource}</p>
        `,
      })
      console.log("[v0] Admin notification sent")
    } catch (adminError) {
      console.error("[v0] Admin notification failed:", adminError)
    }

    // Schedule priced quote for installation/replacement only — never for Réparation.
    let error: { message: string } | null = null
    if (quoteHtml) {
      const scheduledAt = new Date(Date.now() + 20 * 60 * 1000).toISOString()
      const quoteResult = await resend.emails.send({
        from: "Bluemoon Plumbing <noreply@remplacementchauffeeau.ca>",
        to: [email],
        replyTo: "inforemplacementchauffeeau@gmail.com",
        subject: `Soumission ${quoteNumber} — ${name} — ${capacityLabel} — ${city}`,
        html: quoteHtml,
        scheduledAt,
      })
      error = quoteResult.error
      if (error) {
        console.error("[v0] Quote email failed:", error)
      } else {
        console.log("[v0] Quote email sent successfully:", quoteResult.data)
      }
    } else {
      console.log("[v0] Skipping priced quote email for repair request")
    }

    // Send confirmation email to customer (even if quote email failed)
    try {
      const timing = (locale: "fr" | "en") => {
        const labels = translations[locale].timelines
        return Object.hasOwn(labels, timeline)
          ? labels[timeline as keyof typeof labels]
          : locale === "fr" ? "Non précisé" : "Not specified"
      }
      const englishService = workType === "Réparation" ? "Repair"
        : workType === "Nouvelle installation" ? "New installation"
        : workType === "Remplacement" ? "Replacement"
        : workType === "Urgence" ? "Urgent request" : "Installation"
      await resend.emails.send({
        from: "RemplacementChauffeEau.ca <noreply@remplacementchauffeeau.ca>",
        to: [email],
        subject: "Chauffe-eau : demande reçue | Water heater request received",
        html: `
        <div style="font-family: Arial, sans-serif; max-width: 600px; margin: 0 auto;">
          <div style="background: linear-gradient(135deg, #0891b2 0%, #0e7490 100%); padding: 30px; text-align: center;">
            <h1 style="color: white; margin: 0; font-size: 24px;">RemplacementChauffeEau.ca</h1>
          </div>
          
          <div style="padding: 30px; background: #f8fafc;">
            <h2 style="color: #0891b2; margin-top: 0;">Merci ${name}!</h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #334155;">
              Nous avons reçu votre demande pour un chauffe-eau électrique. Selon les disponibilités des installateurs partenaires vérifiés de votre secteur, vous pourrez comparer jusqu’à 3 soumissions gratuites, sans engagement.
            </p>
            
            <div style="background: white; border-left: 4px solid #0891b2; padding: 20px; margin: 20px 0;">
              <p style="margin: 0; color: #0f172a; font-weight: bold;">${translations.fr.hero.followUp}</p>
              <p style="margin: 10px 0 0; color: #475569;">Ce délai concerne le premier contact. Aucun rendez-vous n’est réservé. En cas de fuite active, appelez un service de plomberie d’urgence sans attendre.</p>
            </div>
            
            <h3 style="color: #0891b2; margin-top: 30px;">R&eacute;capitulatif de votre demande</h3>
            <ul style="background: white; padding: 20px; border-radius: 8px; line-height: 1.8;">
              <li><strong>Service:</strong> ${workType}</li>
              <li><strong>Nombre de chauffe-eau:</strong> ${quantity || "Non sp&eacute;cifi&eacute;"}</li>
              <li><strong>Capacit&eacute;:</strong> ${capacityLabel}</li>
              <li><strong>Ville:</strong> ${city}</li>
              <li><strong>Moment souhaité :</strong> ${timing("fr")}</li>
            </ul>
            
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;" />
            
            <h2 style="color: #0891b2;">Thank you, ${name}!</h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #334155;">
              We’ve received your electric water heater request. Depending on the availability of verified partner installers in your area, you can compare up to 3 free quotes with no obligation.
            </p>
            
            <div style="background: white; border-left: 4px solid #0891b2; padding: 20px; margin: 20px 0;">
              <p style="margin: 0; color: #0f172a; font-weight: bold;">${translations.en.hero.followUp}</p>
              <p style="margin: 10px 0 0; color: #475569;">That’s when you’ll first hear from us. No appointment has been booked. If your tank is leaking now, call an emergency plumbing service right away.</p>
            </div>
            
            <h3 style="color: #0891b2; margin-top: 30px;">Your request summary</h3>
            <ul style="background: white; padding: 20px; border-radius: 8px; line-height: 1.8;">
              <li><strong>Service:</strong> ${englishService}</li>
              <li><strong>Number of water heaters:</strong> ${quantity || "Not specified"}</li>
              <li><strong>Capacity:</strong> ${capacity === "Autre" ? "Other" : capacity || "Not specified"}</li>
              <li><strong>City:</strong> ${city}</li>
              <li><strong>Preferred timing:</strong> ${timing("en")}</li>
            </ul>
            
            <div style="text-align: center; margin-top: 40px;">
              <a href="https://www.remplacementchauffeeau.ca/comment-ca-marche">Questions à poser à l’installateur</a><br />
              <a href="https://www.remplacementchauffeeau.ca/en/how-it-works">Questions to ask the installer</a>
            </div>

            <div style="background: #f1f5f9; border-radius: 8px; padding: 16px; margin-top: 24px; text-align: center;">
              <p style="margin: 0; font-size: 14px; color: #334155;">Questions? <a href="mailto:inforemplacementchauffeeau@gmail.com" style="color: #0e7490; font-weight: 600;">inforemplacementchauffeeau@gmail.com</a></p>
            </div>
          </div>
          
          <div style="background: #0f172a; padding: 20px; text-align: center;">
            <p style="color: #94a3b8; font-size: 12px; margin: 0 0 6px 0;">
              RemplacementChauffeEau.ca &mdash; plateforme de comparaison (chauffe-eau &eacute;lectriques r&eacute;sidentiels, Grand Montr&eacute;al)
            </p>
            <p style="color: #64748b; font-size: 11px; margin: 0;">
              La plateforme facilite la mise en relation; les travaux sont r&eacute;alis&eacute;s par les installateurs partenaires. / We connect homeowners with installers; installers carry out the work.
            </p>
        </div>
      </div>
      `,
    })
    } catch (confirmError) {
      console.error("[v0] Confirmation email failed:", confirmError)
    }

    try {
      await track("Lead", { source: visitSource }, { request })
    } catch (trackError) {
      console.error("[v0] Lead analytics failed:", trackError)
    }

    return NextResponse.json({ success: true, quoteNumber, quoteEmailError: error ? error.message : null })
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
