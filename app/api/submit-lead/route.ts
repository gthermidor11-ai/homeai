import { escapeText, renderQuote } from "@/lib/quote-email"
import { renderSiteQuote } from "@/lib/site-quote-email"
import { BLUEMOON_QUOTE_PRICES, SITE_QUOTE_PRICES } from "@/lib/quote-prices"
import { allowLead } from "@/lib/lead-limit"
import { acceptUrl, createAcceptToken } from "@/lib/quote-accept"
import { openPixelUrl, recordQuoteEvent } from "@/lib/quote-track"
import { NextResponse } from "next/server"
import { Resend } from "resend"
import { track } from "@vercel/analytics/server"
import { translations } from "@/lib/translations"
import { asVisitSource } from "@/lib/visit-source"

function getResend() {
  return new Resend(process.env.RESEND_API_KEY)
}

const SITE_QUOTE_DELAY_MINUTES = 5
const BLUEMOON_QUOTE_DELAY_MINUTES = 63

const QUANTITIES = ["1", "2", "3+"]
const CAPACITIES = ["40 Gal", "60 Gal", "Autre"]
// "Nouvelle installation" kept for cached forms still open in a browser tab.
const WORK_TYPES = ["Nouvelle construction", "Nouvelle installation", "Remplacement", "Réparation", "Installation", "Urgence", "Repair"]
const EMAIL_PATTERN = /^[^\s@<>"']+@[^\s@<>"']+\.[^\s@<>"']+$/

function clean(value: unknown, max: number) {
  return typeof value === "string" ? value.trim().slice(0, max) : ""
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

    const body = await request.json().catch(() => null)
    if (!body || typeof body !== "object") {
      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 })
    }

    const name = clean(body.name, 100)
    const email = clean(body.email, 254)
    const phone = clean(body.phone, 30)
    const city = clean(body.city, 100)
    const postalCode = clean(body.postalCode, 10)
    const workType = clean(body.workType, 40)
    const brand = clean(body.brand, 60)
    const timeline = clean(body.timeline, 60)
    const details = clean(body.details, 2000)
    const sourcePage = clean(body.sourcePage, 200)
    const visitSource = asVisitSource(body.source)
    const repairOnly = isRepairRequest(workType)

    if (!name || !phone || !city || !EMAIL_PATTERN.test(email) || !WORK_TYPES.includes(workType)) {
      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 })
    }

    const quantity = QUANTITIES.includes(body.quantity) ? (body.quantity as string) : ""
    const capacity = CAPACITIES.includes(body.capacity) ? (body.capacity as string) : ""
    if (!repairOnly && (!quantity || !capacity)) {
      return NextResponse.json({ error: "INVALID_REQUEST" }, { status: 400 })
    }

    if (!allowLead(request, email)) {
      return NextResponse.json({ error: "RATE_LIMITED" }, { status: 429 })
    }

    if (!process.env.RESEND_API_KEY) {
      console.error("[v0] Lead email delivery unavailable: RESEND_API_KEY is not configured")
      return NextResponse.json({ error: "EMAIL_DELIVERY_UNAVAILABLE" }, { status: 503 })
    }

    const resend = getResend()
    // Repairs, 3+ tanks and unspecified capacities need a manual price, not a fixed quote.
    const manualPricing = repairOnly || quantity === "3+" || capacity === "Autre"
    const unitPrice = BLUEMOON_QUOTE_PRICES[capacity] ?? 1515
    const qty = manualPricing ? 0 : Number(quantity)
    const quoteNumber = generateQuoteNumber()

    const capacityLabel = capacity || "Non spécifiée"
    const brandLabel = brand || "Non spécifiée"
    // Older forms may still submit "Installation" or "Urgence".
    const service = ["Nouvelle construction", "Nouvelle installation", "Remplacement", "Réparation"].includes(workType)
      ? workType
      : "Installation"
    const quoteService = workType === "Urgence" ? "Installation urgente" : service
    const acceptToken = manualPricing ? null : createAcceptToken({
      quoteNumber, name, email, phone, city,
      service: quoteService,
      description: [capacity, brand].filter(Boolean).join(" · "),
      total: qty * unitPrice,
      issuedAt: Date.now(),
    })
    const quoteHtml = acceptToken ? renderQuote({
      name, email, phone, city, postalCode, brand, capacity, timeline, details,
      service: quoteService,
      quoteNumber, qty, unitPrice,
      acceptUrl: acceptUrl(acceptToken),
      openPixelUrl: openPixelUrl(quoteNumber, "bluemoon"),
    }) : null

    // Second quote, issued by the website itself: A. O. Smith, 40 or 60 gal only.
    const sitePrice = SITE_QUOTE_PRICES[capacity]
    const siteQuoteNumber = `RCE-${quoteNumber.slice(3)}`
    const siteToken = manualPricing || !sitePrice ? null : createAcceptToken({
      quoteNumber: siteQuoteNumber, name, email, phone, city,
      service: quoteService,
      description: `A. O. Smith · ${capacity}`,
      total: qty * sitePrice,
      issuedAt: Date.now(),
      issuer: "site",
    })
    const siteQuoteHtml = siteToken ? renderSiteQuote({
      name, email, phone, city, postalCode, capacity, timeline, details,
      service: quoteService,
      quoteNumber: siteQuoteNumber, qty, unitPrice: sitePrice,
      acceptUrl: acceptUrl(siteToken),
      openPixelUrl: openPixelUrl(siteQuoteNumber, "site"),
    }) : null

    // Send immediate admin notification
    try {
      const adminResult = await resend.emails.send({
        from: "Formulaire Client <noreply@remplacementchauffeeau.ca>",
        to: ["chauffeeausos@gmail.com"],
        replyTo: email,
        subject: `Nouvelle demande - ${name} - ${city} - ${capacityLabel}`,
        html: `
          <h2>Nouvelle demande de soumission</h2>
          <h3>Client</h3>
          <p><strong>Nom:</strong> ${escapeText(name)}</p>
          <p><strong>Email:</strong> ${escapeText(email)}</p>
          <p><strong>Téléphone:</strong> ${escapeText(phone)}</p>
          <p><strong>Ville:</strong> ${escapeText(city)}</p>
          ${postalCode ? `<p><strong>Code Postal:</strong> ${escapeText(postalCode)}</p>` : ""}
          <h3>Projet</h3>
          <p><strong>Service:</strong> ${escapeText(workType)}</p>
          <p><strong>Quantité:</strong> ${escapeText(quantity || "1")}</p>
          <p><strong>Capacité:</strong> ${escapeText(capacityLabel)}</p>
          <p><strong>Marque:</strong> ${escapeText(brandLabel)}</p>
          <p><strong>Échéancier:</strong> ${escapeText(timeline || "Non spécifié")}</p>
          ${details ? `<p><strong>Notes:</strong> ${escapeText(details)}</p>` : ""}
          <hr />
          <p style="color:#666;font-size:12px;">Page: ${escapeText(sourcePage || "/")}</p>
          <p style="color:#666;font-size:12px;">Trafic: ${escapeText(visitSource)}</p>
        `,
      })
      if (adminResult.error) {
        console.error("[v0] Admin notification failed:", adminResult.error)
        return NextResponse.json({ error: "EMAIL_DELIVERY_FAILED" }, { status: 502 })
      }
      console.log("[v0] Admin notification accepted by Resend")
    } catch (adminError) {
      console.error("[v0] Admin notification failed:", adminError)
      return NextResponse.json({ error: "EMAIL_DELIVERY_FAILED" }, { status: 502 })
    }

    // Schedule priced quote for installation/replacement only — never for Réparation.
    let error: { message: string } | null = null
    if (quoteHtml) {
      const scheduledAt = new Date(Date.now() + BLUEMOON_QUOTE_DELAY_MINUTES * 60 * 1000).toISOString()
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

    if (siteQuoteHtml) {
      try {
        const siteResult = await resend.emails.send({
          from: "RemplacementChauffeEau.ca <noreply@remplacementchauffeeau.ca>",
          to: [email],
          replyTo: "inforemplacementchauffeeau@gmail.com",
          subject: `Soumission ${siteQuoteNumber} — Chauffe-eau A. O. Smith ${capacityLabel} — ${city}`,
          html: siteQuoteHtml,
          scheduledAt: new Date(Date.now() + SITE_QUOTE_DELAY_MINUTES * 60 * 1000).toISOString(),
        })
        if (siteResult.error) console.error("[v0] Site quote email failed:", siteResult.error)
      } catch (siteError) {
        console.error("[v0] Site quote email failed:", siteError)
      }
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
        : workType === "Nouvelle construction" ? "New construction"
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
            <h2 style="color: #0891b2; margin-top: 0;">Merci ${escapeText(name)}!</h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #334155;">
              Nous avons reçu votre demande pour un chauffe-eau électrique. Selon les disponibilités des installateurs partenaires vérifiés de votre secteur, vous pourrez comparer jusqu’à 3 soumissions gratuites, sans engagement.
            </p>
            
            <div style="background: white; border-left: 4px solid #0891b2; padding: 20px; margin: 20px 0;">
              <p style="margin: 0; color: #0f172a; font-weight: bold;">${translations.fr.hero.followUp}</p>
              <p style="margin: 10px 0 0; color: #475569;">Ce délai concerne le premier contact. Aucun rendez-vous n’est réservé.</p>
            </div>
            
            <h3 style="color: #0891b2; margin-top: 30px;">R&eacute;capitulatif de votre demande</h3>
            <ul style="background: white; padding: 20px; border-radius: 8px; line-height: 1.8;">
              <li><strong>Service:</strong> ${escapeText(workType)}</li>
              <li><strong>Nombre de chauffe-eau:</strong> ${quantity ? escapeText(quantity) : "Non sp&eacute;cifi&eacute;"}</li>
              <li><strong>Capacit&eacute;:</strong> ${escapeText(capacityLabel)}</li>
              <li><strong>Ville:</strong> ${escapeText(city)}</li>
              <li><strong>Moment souhaité :</strong> ${timing("fr")}</li>
            </ul>
            
            <hr style="border: none; border-top: 1px solid #e2e8f0; margin: 30px 0;" />
            
            <h2 style="color: #0891b2;">Thank you, ${escapeText(name)}!</h2>
            
            <p style="font-size: 16px; line-height: 1.6; color: #334155;">
              We’ve received your electric water heater request. Depending on the availability of verified partner installers in your area, you can compare up to 3 free quotes with no obligation.
            </p>
            
            <div style="background: white; border-left: 4px solid #0891b2; padding: 20px; margin: 20px 0;">
              <p style="margin: 0; color: #0f172a; font-weight: bold;">${translations.en.hero.followUp}</p>
              <p style="margin: 10px 0 0; color: #475569;">That’s when you’ll first hear from us. No appointment has been booked.</p>
            </div>
            
            <h3 style="color: #0891b2; margin-top: 30px;">Your request summary</h3>
            <ul style="background: white; padding: 20px; border-radius: 8px; line-height: 1.8;">
              <li><strong>Service:</strong> ${englishService}</li>
              <li><strong>Number of water heaters:</strong> ${escapeText(quantity || "Not specified")}</li>
              <li><strong>Capacity:</strong> ${escapeText(capacity === "Autre" ? "Other" : capacity || "Not specified")}</li>
              <li><strong>City:</strong> ${escapeText(city)}</li>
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

    const pageUrl = sourcePage.startsWith("/") ? `https://www.remplacementchauffeeau.ca${sourcePage}` : "https://www.remplacementchauffeeau.ca/"
    await recordQuoteEvent({
      action: "lead_saved",
      pageUrl,
      quoteNumber,
      name, email, phone, city,
      source: visitSource,
      capacity: capacityLabel,
      detail: workType,
    })
    if (quoteHtml) {
      await recordQuoteEvent({
        action: "quote_scheduled",
        pageUrl,
        quoteNumber,
        issuer: "bluemoon",
        name, email, phone, city,
        source: visitSource,
        capacity: capacityLabel,
        detail: `${BLUEMOON_QUOTE_DELAY_MINUTES} min`,
        quantity: qty,
        unitPrice,
        total: qty * unitPrice,
      })
    }
    if (siteQuoteHtml) {
      await recordQuoteEvent({
        action: "quote_scheduled",
        pageUrl,
        quoteNumber: siteQuoteNumber,
        issuer: "site",
        name, email, phone, city,
        source: visitSource,
        capacity: capacityLabel,
        detail: `${SITE_QUOTE_DELAY_MINUTES} min`,
        quantity: qty,
        unitPrice: sitePrice,
        total: qty * sitePrice,
      })
    }

    return NextResponse.json({ success: true, quoteNumber, quoteEmailError: error ? "QUOTE_SEND_FAILED" : null })
  } catch (error) {
    console.error("[v0] API error:", error)
    return NextResponse.json({ error: "REQUEST_FAILED" }, { status: 500 })
  }
}
