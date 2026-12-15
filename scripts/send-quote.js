import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

async function sendQuote() {
  const name = "Alain Lefin";
  const email = "alainlefin@yahoo.ca";
  const phone = "5149999036";
  const city = "Rive-Sud de Montréal";
  const postalCode = "J3X1L5";
  const workType = "Installation";
  const quantity = "1";
  const capacity = "60 Gal";
  const brand = "Peu importe";
  const timeline = "week";

  const unitPrice = 1499;
  const qty = 1;
  const totalPrice = unitPrice * qty;
  const quoteNumber = `RC-${Date.now().toString().slice(-6)}`;
  const quoteDate = new Date().toLocaleDateString("fr-CA", {
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  });

  const quoteHtml = `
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
            <p style="margin:0;color:#7dd3fc;font-size:14px;">Installation chauffe-eau 60 Gal</p>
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
                <p style="margin:0;font-size:13px;color:#475569;">${city}, ${postalCode}</p>
              </td>
              <td width="4%"></td>
              <!-- Project info -->
              <td width="48%" style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:20px;">
                <p style="margin:0 0 12px;font-size:11px;font-weight:700;color:#0891b2;letter-spacing:2px;text-transform:uppercase;">D&eacute;tails du Projet</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Service&nbsp;:</strong> ${workType}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Quantit&eacute;&nbsp;:</strong> ${qty}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Capacit&eacute;&nbsp;:</strong> ${capacity}</p>
                <p style="margin:0 0 4px;font-size:13px;color:#475569;"><strong>Marque&nbsp;:</strong> ${brand}</p>
                <p style="margin:0;font-size:13px;color:#475569;"><strong>&Eacute;ch&eacute;ancier&nbsp;:</strong> Dans la semaine</p>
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
                  <strong>Installation chauffe-eau 60 Gal</strong><br/>
                  <span style="font-size:12px;color:#64748b;">Installation compl&egrave;te conforme aux normes en vigueur</span>
                </td>
                <td align="center" style="padding:14px 16px;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${qty}</td>
                <td align="right" style="padding:14px 16px;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0;">${unitPrice}&nbsp;$</td>
                <td align="right" style="padding:14px 16px;font-size:14px;color:#0f172a;border-bottom:1px solid #e2e8f0;font-weight:700;">${totalPrice}&nbsp;$</td>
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
                  <tr style="background:#0891b2;">
                    <td style="padding:14px 16px;font-size:15px;font-weight:800;color:#ffffff;">PRIX AVANT TAXES APPLICABLES</td>
                    <td align="right" style="padding:14px 16px;font-size:18px;font-weight:900;color:#ffffff;">${totalPrice}&nbsp;$</td>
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

        </td></tr>

        <!-- FOOTER -->
        <tr>
          <td style="background:#0f172a;padding:22px 40px;text-align:center;">
            <p style="margin:0 0 4px;color:#94a3b8;font-size:12px;">RemplacementChauffeEau.ca &mdash; Service de soumissions gratuites</p>
            <p style="margin:0;color:#64748b;font-size:11px;">inforemplacementchauffeeau@gmail.com</p>
          </td>
        </tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  try {
    const response = await resend.emails.send({
      from: "Soumission RemplacementChauffeEau.ca <noreply@remplacementchauffeeau.ca>",
      to: [email],
      replyTo: "inforemplacementchauffeeau@gmail.com",
      subject: `Soumission ${quoteNumber} — ${name} — 60 Gal — ${city}`,
      html: quoteHtml,
    });

    console.log("Quote sent successfully!");
    console.log("Email ID:", response.data?.id);
    console.log("Recipient:", email);
  } catch (error) {
    console.error("Error sending quote:", error);
  }
}

sendQuote();
