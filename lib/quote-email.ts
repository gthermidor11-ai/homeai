import { translations } from './translations'

interface Quote {
  name: string
  phone: string
  email: string
  city: string
  postalCode?: string
  service: string
  capacity?: string
  brand?: string
  timeline?: string
  details?: string
  quoteNumber: string
  qty: number
  unitPrice: number
  acceptUrl: string
  openPixelUrl?: string
}

export function escapeText(value: unknown) {
  return String(value ?? '').replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('"', '&quot;').replaceAll("'", '&#39;')
}

export function escapeHref(url: string) {
  return url.replaceAll('&', '&amp;').replaceAll('"', '&quot;')
}

/** Table-based CTA: full cell is tappable in Gmail, Apple Mail, and Outlook. */
export function renderAcceptButton(acceptUrl: string, bgColor: string) {
  const href = escapeHref(acceptUrl)
  return `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="margin-top:16px">
<tr><td align="center">
<table role="presentation" cellpadding="0" cellspacing="0" border="0">
<tr><td align="center" bgcolor="${bgColor}" style="border-radius:12px;">
<a href="${href}" target="_blank" rel="noopener noreferrer" style="display:inline-block;padding:16px 28px;font-size:17px;font-weight:bold;line-height:1.25;color:#ffffff;text-decoration:none;">Accepter la soumission</a>
</td></tr></table>
<p style="margin:12px 0 0;font-size:13px;line-height:1.45;color:#475569;text-align:center">Si le bouton ne répond pas, <a href="${href}" target="_blank" rel="noopener noreferrer" style="color:${bgColor};font-weight:bold;text-decoration:underline">ouvrez ce lien</a>.</p>
</td></tr></table>`
}

const navy = '#103c78'
const blue = '#0871cb'
const pale = '#e6f2ff'
const table = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"'
const heading = `margin:24px 0 9px;font-size:14px;letter-spacing:1px;color:${navy};text-transform:uppercase`
const money = (amount: number) => amount.toLocaleString('fr-CA', {style:'currency', currency:'CAD'})

function rows(items: string[][]) {
  return `<table ${table} style="border:1px solid ${pale};border-radius:9px;table-layout:fixed;">
    ${items.map(([label, value], i) => {
      const cell = `padding:9px 12px;${i ? `border-top:1px solid ${pale};` : ''}`
      return `<tr><td width="36%" style="${cell}color:${navy}">${label}</td><td style="${cell}overflow-wrap:anywhere;word-break:break-word">${escapeText(value)}</td></tr>`
    }).join('')}
  </table>`
}

export function renderQuote(q: Quote, now = new Date()) {
  const date = new Intl.DateTimeFormat('fr-CA', { timeZone: 'America/Toronto', dateStyle: 'long' })
  const expiry = new Date(now)
  expiry.setUTCDate(expiry.getUTCDate() + 30)
  const brand = q.brand?.trim()
  const showBrand = brand && ![translations.fr.form.anyBrand, translations.en.form.anyBrand].some(label => label.toLowerCase() === brand.toLowerCase())
  const description = [q.capacity, showBrand ? brand : ''].filter(Boolean).join(' · ')
  const timing = translations.fr.timelines
  const when = q.timeline && Object.hasOwn(timing, q.timeline) ? timing[q.timeline as keyof typeof timing] : q.timeline
  const number = escapeText(q.quoteNumber)
  const contact = 'inforemplacementchauffeeau@gmail.com'
  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bluemoon Plumbing — Soumission ${number}</title>
<style>@media only screen and (max-width:480px){.pad{padding-left:15px!important;padding-right:15px!important}.outer{padding:0!important}.dates td{display:block!important;width:auto!important;padding:5px 12px!important}}</style></head>
<body style="margin:0;background:${pale};font:15px/1.5 Arial,sans-serif;color:#101e3d;">
<table ${table} bgcolor="${pale}"><tr><td class="outer" align="center" style="padding:26px 8px">
<table ${table} bgcolor="#ffffff" style="max-width:600px;border-radius:14px;text-align:left;font:15px/1.5 Arial,sans-serif;color:#101e3d;">
<tr><td class="pad" bgcolor="${navy}" style="padding:12px 30px">
  <table ${table}><tr><td style="color:#fff;font-size:14px;font-weight:bold;letter-spacing:1px">SOUMISSION OFFICIELLE</td><td align="right" style="color:#fff;font-size:14px;white-space:nowrap">${number}</td></tr></table>
</td></tr>
<tr><td class="pad" style="padding:0 30px 28px">
  <table ${table}><tr><td align="center" style="padding:32px 0;border-bottom:2px solid ${blue}"><img width="228" src="https://www.remplacementchauffeeau.ca/bluemoon-plumbing.png" alt="Bluemoon Plumbing" style="display:block;width:228px;max-width:100%;height:auto;color:${navy};font-size:20px;font-weight:bold"></td></tr></table>
  <h1 style="margin:22px 0 2px;font-size:26px;line-height:1.2;color:${navy}">Soumission et estimation</h1>
  <p style="margin:0 0 16px;color:${blue}">${escapeText(q.service)} de chauffe-eau électrique</p>
  <table ${table} class="dates" bgcolor="${pale}" style="border-radius:9px;padding:7px 0"><tr>
    ${[['N° de soumission',number],['Date',date.format(now)],['Valide jusqu’au',date.format(expiry)]].map(([label,value]) => `<td width="33%" style="padding:5px 12px;font-size:14px;color:${navy}">${label}<br><strong>${value}</strong></td>`).join('')}
  </tr></table>
  <p style="margin:22px 0 6px">Bonjour ${escapeText(q.name)},</p>
  <p style="margin:0">Merci pour votre demande. Voici la soumission de Bluemoon Plumbing pour les travaux${q.city ? ` à ${escapeText(q.city)}` : ''}.</p>
  <h2 style="${heading}">Préparée pour</h2>
  ${rows([['Client',q.name],['Téléphone',q.phone],['Courriel',q.email],['Lieu des travaux',[q.city,q.postalCode].filter(Boolean).join(', ')],...(when ? [['Délai souhaité',when]] : [])])}
  <h2 style="${heading}">Services inclus</h2>
  <table ${table} style="border:1px solid ${pale};border-radius:9px">
    ${[`<strong>${escapeText(q.service)} de chauffe-eau électrique</strong>${description ? `<br>${escapeText(description)}` : ''}<br>${q.qty} × ${money(q.unitPrice)}`, 'Raccordement de plomberie et mise en marche', 'Inspection finale de conformité'].map((item,i) => `<tr><td width="18" valign="top" style="padding:11px 0 10px 12px"><div style="background:${blue};color:#fff;text-align:center;font:bold 14px/18px Arial;border-radius:50%;width:18px">+</div></td><td style="padding:9px 12px;${i ? `border-top:1px solid ${pale}` : ''}">${item}</td></tr>`).join('')}
  </table>
  ${q.details ? `<h2 style="${heading}">Notes du client</h2><p style="white-space:pre-wrap;overflow-wrap:anywhere;margin:0">${escapeText(q.details)}</p>` : ''}
  <p style="margin:18px 0"><strong>Garantie incluse</strong><br>8 ans sur la cuve, 1 an sur les pièces et 1 an sur la main-d’œuvre.</p>
  <table ${table} bgcolor="${navy}" style="border-radius:9px"><tr><td style="padding:15px;color:#fff;font-weight:bold">Total avant taxes applicables</td><td align="right" style="padding:15px;color:#fff;white-space:nowrap;font-size:22px;font-weight:bold">${money(q.qty*q.unitPrice)}</td></tr></table>
  ${renderAcceptButton(q.acceptUrl, blue)}
  ${q.openPixelUrl ? `<img src="${escapeHref(q.openPixelUrl)}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0">` : ''}
  <p style="text-align:center;margin:16px 0 0;font-size:14px;color:${navy}">Pour plus d’information, écrivez-nous à <a href="mailto:${contact}" style="color:${blue};font-weight:bold">${contact}</a> ou répondez à ce courriel.<br><strong>Bluemoon Plumbing</strong></p>
</td></tr></table></td></tr></table></body></html>`
}
