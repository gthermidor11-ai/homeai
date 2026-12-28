import { escapeText } from './quote-email'

export const SITE_QUOTE_PRICES: Record<string, number> = { '40 Gal': 1499, '60 Gal': 1569 }

interface SiteQuote {
  name: string
  phone: string
  email: string
  city: string
  postalCode?: string
  service: string
  capacity: string
  timeline?: string
  details?: string
  quoteNumber: string
  qty: number
  unitPrice: number
  acceptUrl: string
  openPixelUrl?: string
}

const ink = '#0b2a35'
const teal = '#0e7490'
const mist = '#ecfeff'
const line = '#cfe9ef'
const slate = '#475569'
const table = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"'
const money = (amount: number) => amount.toLocaleString('fr-CA', { style: 'currency', currency: 'CAD' })
const label = `font-size:12px;letter-spacing:1.4px;text-transform:uppercase;color:${teal};font-weight:bold`

const warranty = [
  ['8 ans', 'sur la cuve'],
  ['1 an', 'sur les pièces'],
  ['1 an', 'sur la main-d’œuvre'],
]

export function renderSiteQuote(q: SiteQuote, now = new Date()) {
  const date = new Intl.DateTimeFormat('fr-CA', { timeZone: 'America/Toronto', dateStyle: 'long' })
  const expiry = new Date(now)
  expiry.setUTCDate(expiry.getUTCDate() + 30)
  const number = escapeText(q.quoteNumber)
  const gallons = q.capacity.replace(' Gal', ' gallons')
  const contact = 'inforemplacementchauffeeau@gmail.com'
  const subtotal = q.qty * q.unitPrice
  const location = [q.city, q.postalCode].filter(Boolean).join(', ')

  const included = [
    `Chauffe-eau électrique <strong>A. O. Smith</strong> de ${escapeText(gallons)}${q.qty > 1 ? ` (× ${q.qty})` : ''}`,
    'Installation et raccordement de plomberie',
    'Mise en marche',
    'Inspection finale de conformité',
  ]

  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>RemplacementChauffeEau.ca — Soumission ${number}</title>
<style>@media only screen and (max-width:480px){.pad{padding-left:18px!important;padding-right:18px!important}.outer{padding:0!important}.tile{display:block!important;width:auto!important;padding:0 0 8px!important}.tile>div{padding:12px!important}.qn{display:none!important}.price{font-size:38px!important}.meta td{display:block!important;width:auto!important}}</style></head>
<body style="margin:0;background:#e9f1f4;font:15px/1.55 Arial,sans-serif;color:${ink};">
<table ${table} bgcolor="#e9f1f4"><tr><td class="outer" align="center" style="padding:26px 8px">
<table ${table} bgcolor="#ffffff" style="max-width:620px;border-radius:16px;overflow:hidden;text-align:left;font:15px/1.55 Arial,sans-serif;color:${ink};">

<tr><td class="pad" style="padding:22px 32px;border-bottom:1px solid ${line}">
  <table ${table}><tr>
    <td width="52" valign="middle"><img src="https://www.remplacementchauffeeau.ca/brand-logo.png" width="46" height="46" alt="" style="display:block;width:46px;height:46px;border-radius:10px"></td>
    <td valign="middle" style="font-size:19px;font-weight:bold;color:${ink}">Remplacement<span style="color:${teal}">ChauffeEau</span>.ca</td>
    <td class="qn" align="right" valign="middle" style="font-size:13px;color:${slate};white-space:nowrap">${number}</td>
  </tr></table>
</td></tr>

<tr><td bgcolor="${ink}" class="pad" style="padding:34px 32px 32px">
  <p style="margin:0 0 10px;${label};color:#7dd3e8">Votre soumission</p>
  <h1 style="margin:0;font-size:27px;line-height:1.2;color:#ffffff">Chauffe-eau électrique A. O. Smith, ${escapeText(gallons)}</h1>
  <p style="margin:8px 0 22px;color:#b6d7e0">${escapeText(q.service)} clé en main${location ? ` · ${escapeText(location)}` : ''}</p>
  <table ${table}><tr><td>
    <span class="price" style="font-size:46px;line-height:1;font-weight:bold;color:#ffffff">${money(subtotal)}</span><br>
    <span style="font-size:14px;color:#b6d7e0">avant taxes applicables${q.qty > 1 ? ` · ${q.qty} × ${money(q.unitPrice)}` : ''}</span>
  </td></tr></table>
</td></tr>

<tr><td class="pad" style="padding:30px 32px 32px">
  <p style="margin:0 0 6px;font-size:16px">Bonjour ${escapeText(q.name)},</p>
  <p style="margin:0 0 26px;color:${slate}">Merci d’avoir fait confiance à RemplacementChauffeEau.ca. Voici notre soumission pour le remplacement de votre chauffe-eau.</p>

  <p style="margin:0 0 10px;${label}">Ce qui est inclus</p>
  <table ${table} style="border:1px solid ${line};border-radius:12px">
    ${included.map((item, i) => `<tr><td width="34" valign="top" style="padding:12px 0 12px 14px;${i ? `border-top:1px solid ${line};` : ''}"><div style="width:20px;height:20px;border-radius:50%;background:${teal};color:#fff;text-align:center;font:bold 12px/20px Arial">&#10003;</div></td><td style="padding:11px 14px 11px 10px;${i ? `border-top:1px solid ${line};` : ''}">${item}</td></tr>`).join('')}
  </table>

  <p style="margin:28px 0 10px;${label}">Garantie incluse</p>
  <table ${table}><tr>
    ${warranty.map(([years, text], i) => `<td class="tile" width="33%" valign="top" style="padding:0 ${i < 2 ? 8 : 0}px 0 0"><div style="background:${mist};border-radius:12px;padding:16px 10px;text-align:center"><div style="font-size:26px;font-weight:bold;color:${teal};line-height:1.1">${years}</div><div style="font-size:13px;color:${ink};margin-top:4px">${text}</div></div></td>`).join('')}
  </tr></table>

  <p style="margin:28px 0 10px;${label}">Détails de la soumission</p>
  <table ${table} class="meta" style="font-size:14px">
    ${[['N° de soumission', q.quoteNumber], ['Préparée pour', q.name], ['Téléphone', q.phone], ['Courriel', q.email], ['Date', date.format(now)], ['Valide jusqu’au', date.format(expiry)]].map(([k, v], i) => `<tr><td width="36%" style="padding:8px 0;${i ? `border-top:1px solid ${line};` : ''}color:${slate}">${k}</td><td style="padding:8px 0;${i ? `border-top:1px solid ${line};` : ''}font-weight:bold;overflow-wrap:anywhere;word-break:break-word">${escapeText(v)}</td></tr>`).join('')}
  </table>
  ${q.details ? `<p style="margin:22px 0 6px;${label}">Vos notes</p><p style="margin:0;white-space:pre-wrap;overflow-wrap:anywhere;color:${slate}">${escapeText(q.details)}</p>` : ''}

  <table ${table} style="margin-top:30px"><tr><td align="center">
    <a href="${escapeText(q.acceptUrl)}" style="display:block;background:${teal};color:#ffffff;border-radius:12px;text-decoration:none;padding:17px;font-size:18px;font-weight:bold">Accepter la soumission</a>
    ${q.openPixelUrl ? `<img src="${escapeText(q.openPixelUrl)}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0">` : ''}
    <p style="margin:10px 0 0;font-size:13px;color:${slate}">Un clic pour confirmer. Nous communiquerons ensuite avec vous pour planifier l’installation.</p>
  </td></tr></table>
</td></tr>

<tr><td bgcolor="${mist}" class="pad" style="padding:20px 32px;text-align:center;font-size:14px;color:${ink}">
  Pour plus d’information, écrivez-nous à <a href="mailto:${contact}" style="color:${teal};font-weight:bold">${contact}</a> ou répondez à ce courriel.
</td></tr>
<tr><td bgcolor="${ink}" class="pad" style="padding:16px 32px;text-align:center;font-size:12px;color:#8fb3be">RemplacementChauffeEau.ca · Chauffe-eau électriques résidentiels · Grand Montréal</td></tr>
</table></td></tr></table></body></html>`
}
