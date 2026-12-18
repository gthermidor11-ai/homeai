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

function formatDate() {
  return new Date().toLocaleDateString("fr-CA", { year: "numeric", month: "2-digit", day: "2-digit" })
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
    const quoteDate = formatDate()

    const capacityLabel = capacity || "Non spécifiée"
    const brandLabel = brand || "Non spécifiée"
    // Older forms may still submit "Installation" or "Urgence".
    const service = workType === "Nouvelle installation" || workType === "Remplacement" || workType === "Réparation"
      ? workType
      : "Installation"
    const serviceDescription = workType === "Urgence"
      ? "Installation chauffe-eau urgence"
      : `${service} de chauffe-eau électrique ${capacityLabel} ${brandLabel}`

    // Priced install/replacement quote HTML — never sent for Réparation (repair pricing is not a flat tank quote).
    const quoteHtml = repairOnly ? null : `
<!DOCTYPE html>
<html lang="fr">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Soumission ${quoteNumber}</title>
</head>
<body style="margin:0;padding:0;background:#f1f5f9;font-family:'Segoe UI',Arial,sans-serif;">
  <table width="100%" cellpadding="0" cellspacing="0" style="background:#f1f5f9;padding:30px 0;">
    <tr><td align="center">
      <table width="620" cellpadding="0" cellspacing="0" style="background:#ffffff;border-radius:12px;overflow:hidden;box-shadow:0 4px 24px rgba(0,0,0,0.10);">

        <!-- HEADER -->
        <tr>
          <td style="background:linear-gradient(135deg,#0c4a6e 0%,#0891b2 100%);padding:36px 40px 28px;text-align:center;">
            <p style="margin:0 0 4px;color:#bae6fd;font-size:13px;letter-spacing:2px;text-transform:uppercase;">RemplacementChauffeEau.ca</p>
            <h1 style="margin:0 0 6px;color:#ffffff;font-size:28px;font-weight:800;letter-spacing:1px;">SOUMISSION OFFICIELLE</h1>
            <p style="margin:0;color:#7dd3fc;font-size:14px;">${serviceDescription}</p>
          </td>
        </tr>

        <!-- QUOTE META -->
        <tr>
          <td style="background:#0c4a6e;padding:14px 40px;">
            <table width="100%" cellpadding="0" cellspacing="0">
              <tr>
                <td style="color:#bae6fd;font-size:13px;">N&deg; Soumission&nbsp;: <strong style="color:#fff;">${quoteNumber}</strong></td>
                <td align="right" style="color:#bae6fd;font-size:13px;">Date&nbsp;: <strong style="color:#fff;">${quoteDate}</strong></td>
              </tr>
            </table>
          </td>
        </tr>

        <!-- BODY -->
        <tr><td style="padding:32px 40px;">

          <!-- CLIENT + PROJECT side by side -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
            <tr valign="top">
              <!-- Client info -->
              <td width="48%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;">
                <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#0891b2;letter-spacing:2px;text-transform:uppercase;">Informations Client</p>
                <p style="margin:0 0 6px;font-size:14px;color:#0f172a;"><strong>${name}</strong></p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;">${email}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;">${phone}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;">${city}${postalCode ? ",&nbsp;" + postalCode : ""}</p>
              </td>
              <td width="4%"></td>
              <!-- Project info -->
              <td width="48%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;">
                <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#0891b2;letter-spacing:2px;text-transform:uppercase;">D&eacute;tails du Projet</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Service&nbsp;:</strong> ${workType}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Quantit&eacute;&nbsp;:</strong> ${quantity || "1"}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Capacit&eacute;&nbsp;:</strong> ${capacityLabel}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Marque&nbsp;:</strong> ${brandLabel}</p>
                <p style="margin:0;font-size:13px;color:#475569;"><strong>&Eacute;ch&eacute;ancier&nbsp;:</strong> ${timeline || "Non sp&eacute;cifi&eacute;"}</p>
              </td>
            </tr>
          </table>

          <!-- LINE ITEMS TABLE -->
          <table width="100%" cellpadding="0" cellspacing="0" style="border-collapse:collapse;margin-bottom:20px;">
            <thead>
              <tr style="background:#0c4a6e;">
                <th align="left" style="padding:12px 16px;color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-radius:6px 0 0 0;">Description</th>
                <th align="center" style="padding:12px 16px;color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">Qté</th>
                <th align="right" style="padding:12px 16px;color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;">Prix unit.</th>
                <th align="right" style="padding:12px 16px;color:#fff;font-size:12px;font-weight:700;text-transform:uppercase;letter-spacing:1px;border-radius:0 6px 0 0;">Total</th>
              </tr>
            </thead>
            <tbody>
              <tr style="background:#f8fafc;">
                <td style="padding:14px 16px;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0;">
                  <strong>${serviceDescription}</strong><br/>
                  <span style="font-size:12px;color:#64748b;">${service} conforme aux normes en vigueur</span>
                </td>
                <td align="center" style="padding:14px 16px;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${qty}</td>
                <td align="right" style="padding:14px 16px;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${unitPrice}&nbsp;$</td>
                <td align="right" style="padding:14px 16px;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0;font-weight:700;">${unitPrice * qty}&nbsp;$</td>
              </tr>
              <tr>
                <td style="padding:12px 16px;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0;">Raccordement plomberie et mise en marche</td>
                <td align="center" style="padding:12px 16px;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0;">1</td>
                <td align="right" style="padding:12px 16px;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0;">Inclus</td>
                <td align="right" style="padding:12px 16px;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0;">Inclus</td>
              </tr>
              <tr>
                <td style="padding:12px 16px;font-size:13px;color:#475569;">Inspection finale de conformit&eacute;</td>
                <td align="center" style="padding:12px 16px;font-size:13px;color:#475569;">1</td>
                <td align="right" style="padding:12px 16px;font-size:13px;color:#475569;">Inclus</td>
                <td align="right" style="padding:12px 16px;font-size:13px;color:#475569;">Inclus</td>
              </tr>
            </tbody>
          </table>

          <!-- TOTALS -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:28px;">
            <tr>
              <td width="55%"></td>
              <td width="45%">
                <table width="100%" cellpadding="0" cellspacing="0" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;overflow:hidden;">
                  <tr>
                    <td style="padding:10px 16px;font-size:13px;color:#475569;border-bottom:1px solid #e2e8f0;">Sous-total</td>
                    <td align="right" style="padding:10px 16px;font-size:13px;color:#0f172a;font-weight:600;border-bottom:1px solid #e2e8f0;">${unitPrice * qty}&nbsp;$</td>
                  </tr>
                  <tr style="background:#0891b2;">
                    <td style="padding:14px 16px;font-size:15px;font-weight:800;color:#ffffff;">PRIX AVANT TAXES APPLICABLES</td>
                    <td align="right" style="padding:14px 16px;font-size:18px;font-weight:900;color:#ffffff;">${unitPrice * qty}&nbsp;$</td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- GUARANTEE -->
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#ecfdf5;border:1px solid #6ee7b7;border-radius:8px;margin-bottom:28px;">
            <tr>
              <td style="padding:18px 20px;">
                <p style="margin:0 0 10px;font-size:11px;font-weight:700;color:#065f46;letter-spacing:2px;text-transform:uppercase;">Garantie Incluse</p>
                <table width="100%" cellpadding="0" cellspacing="0">
                  <tr>
                    <td width="33%" style="font-size:13px;color:#065f46;"><strong>8 ans</strong> sur la cuve</td>
                    <td width="33%" style="font-size:13px;color:#065f46;"><strong>6 ans</strong> sur les pi&egrave;ces</td>
                    <td width="33%" style="font-size:13px;color:#065f46;"><strong>1 an</strong> sur la main-d&apos;&oelig;uvre</td>
                  </tr>
                </table>
              </td>
            </tr>
          </table>

          <!-- VALIDITY NOTE -->
          <table width="100%" cellpadding="0" cellspacing="0" style="margin-bottom:10px;">
            <tr>
              <td align="center" style="padding:6px;">
                <span style="display:inline-block;background:#fef9c3;color:#854d0e;font-size:12px;font-weight:700;padding:6px 16px;border-radius:20px;margin:4px;">Soumission valide 30 jours</span>
              </td>
            </tr>
          </table>

          ${details ? `<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;padding:16px;margin-top:16px;"><p style="margin:0 0 6px;font-size:12px;font-weight:700;color:#c2410c;text-transform:uppercase;letter-spacing:1px;">Notes du client</p><p style="margin:0;font-size:13px;color:#431407;">${details}</p></div>` : ""}

        </td></tr>

        <!-- FOOTER -->
        <tr>
          <td style="background:#0f172a;padding:22px 40px;text-align:center;">
            <p style="margin:0 0 8px;color:#ffffff;font-size:13px;font-weight:700;">R&eacute;pondre par courriel &agrave; <a href="mailto:inforemplacementchauffeeau@gmail.com" style="color:#38bdf8;text-decoration:none;">inforemplacementchauffeeau@gmail.com</a> pour confirmer la soumission</p>
            <p style="margin:0 0 4px;color:#94a3b8;font-size:12px;">RemplacementChauffeEau.ca &mdash; Service de soumissions gratuites</p>
            <p style="margin:0;color:#64748b;font-size:11px;">Source&nbsp;: ${sourcePage || "/"}</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`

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
        from: "Soumission RemplacementChauffeEau.ca <noreply@remplacementchauffeeau.ca>",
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
