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

const navy = '#16264c'
const blue = '#0871cb'
const paper = '#eef2f7'
const tint = '#e7f1fd'
const rule = '#c3cfdf'
const gray = '#5b6b82'
const sans = 'Arial, Helvetica, sans-serif'
const mono = "'Courier New', Courier, monospace"
const table = 'role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0"'
const money = (amount: number) => amount.toLocaleString('fr-CA', { style: 'currency', currency: 'CAD' })

function field(label: string, value: string) {
  return `<div style="border-bottom:1px solid ${rule};padding:9px 0 7px">
    <div style="font:bold 11px/1.2 ${mono};letter-spacing:1px;color:${blue};text-transform:uppercase">${label}</div>
    <div style="font:bold 15px/1.4 ${sans};color:${navy};margin-top:3px;overflow-wrap:anywhere;word-break:break-word">${escapeText(value)}</div>
  </div>`
}

function sectionTitle(title: string) {
  return `<table ${table} style="margin:26px 0 10px"><tr><td style="border-bottom:2px solid ${navy};padding:0 0 6px">
    <span style="font:bold 12px/1.2 ${mono};letter-spacing:1.6px;color:${navy};text-transform:uppercase">${title}</span>
  </td></tr></table>`
}

function lineItem(description: string, qty: string, amount: string) {
  return `<tr>
    <td style="padding:11px 10px;border-top:1px solid ${navy};font:15px/1.45 ${sans};color:${navy};overflow-wrap:anywhere;word-break:break-word">${description}</td>
    <td class="qcol" width="44" align="center" style="padding:11px 6px;border-top:1px solid ${navy};font:14px ${mono};color:${navy}">${qty}</td>
    <td width="112" align="right" style="padding:11px 10px;border-top:1px solid ${navy};font:bold 15px ${mono};color:${navy};white-space:nowrap">${amount}</td>
  </tr>`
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
  const href = escapeHref(q.acceptUrl)
  const subtotal = q.qty * q.unitPrice
  const location = [q.city, q.postalCode].filter(Boolean).join(', ')
  const issued = date.format(now)
  const validUntil = date.format(expiry)

  const spec = `${escapeText(q.service)} de chauffe-eau électrique${description ? ` · ${escapeText(description)}` : ''}<br><span style="font:13px/1.4 ${sans};color:${gray}">${q.qty} × ${money(q.unitPrice)} l’unité</span>`

  return `<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Bluemoon Plumbing — Estimation ${number}</title>
<style>@media only screen and (max-width:480px){.outer{padding:12px 0!important}.doc{border-left:0!important;border-right:0!important}.pad{padding-left:18px!important;padding-right:18px!important}.cell{display:block!important;width:auto!important;padding-left:0!important;padding-right:0!important}.f{display:block!important;width:auto!important;text-align:left!important;padding:0 0 10px!important}.qcol{display:none!important}h1{font-size:21px!important}}</style></head>
<body style="margin:0;background:${paper};font:15px/1.5 ${sans};color:${navy};">
<table ${table} bgcolor="${paper}"><tr><td class="outer" align="center" style="padding:24px 8px">
<table ${table} class="doc" bgcolor="#ffffff" style="max-width:600px;text-align:left;border:2px solid ${navy};font:15px/1.5 ${sans};color:${navy};">

<tr><td class="pad" style="padding:22px 28px 16px">
  <table ${table}><tr>
    <td valign="middle"><img width="200" src="https://www.remplacementchauffeeau.ca/bluemoon-plumbing.png" alt="Bluemoon Plumbing" style="display:block;width:200px;max-width:100%;height:auto;color:${navy};font-size:20px;font-weight:bold"></td>
    <td align="right" valign="top">
      <table cellpadding="0" cellspacing="0" border="0" style="border:2px solid ${navy}">
        <tr><td style="padding:7px 11px 3px;font:bold 11px/1.2 ${mono};letter-spacing:1.5px;color:${blue}">ESTIMATION</td></tr>
        <tr><td style="padding:0 11px 7px;font:bold 15px/1.2 ${mono};color:${navy};white-space:nowrap">${number}</td></tr>
      </table>
    </td>
  </tr></table>
</td></tr>

<tr><td bgcolor="${blue}" height="5" style="font-size:0;line-height:0">&nbsp;</td></tr>

<tr><td class="pad" style="padding:26px 28px 4px">
  <p style="margin:0 0 7px;font:bold 11px/1.3 ${mono};letter-spacing:1.6px;color:${blue}">SOUMISSION DE TRAVAUX</p>
  <h1 style="margin:0;font:bold 25px/1.2 ${sans};letter-spacing:-0.2px;color:${navy}">Remplacement de chauffe-eau électrique${q.capacity ? ` — ${escapeText(q.capacity)}` : ''}</h1>
  <p style="margin:12px 0 0;font:15px/1.55 ${sans};color:${gray}">Bonjour ${escapeText(q.name)}, vous trouverez ci-dessous le détail des travaux${location ? ` à ${escapeText(location)}` : ''}, le montant et les conditions. Cette estimation est valide jusqu’au <strong style="color:${navy}">${validUntil}</strong>.</p>
</td></tr>

<tr><td class="pad" style="padding:0 28px 4px">
  ${sectionTitle('Fiche du mandat')}
  <table ${table} class="grid"><tr>
    <td class="cell" width="50%" valign="top" style="padding-right:14px">
      ${field('Client', q.name)}
      ${field('Téléphone', q.phone)}
      ${field('Courriel', q.email)}
    </td>
    <td class="cell" width="50%" valign="top" style="padding-left:14px">
      ${field('Lieu des travaux', location)}
      ${field('Date d’émission', issued)}
      ${field('Valide jusqu’au', validUntil)}
      ${when ? field('Délai souhaité', when) : ''}
    </td>
  </tr></table>
</td></tr>

<tr><td class="pad" style="padding:0 28px 4px">
  ${sectionTitle('Détail des travaux')}
  <table ${table} style="border:1px solid ${navy}">
    <tr bgcolor="${navy}">
      <td style="padding:8px 10px;font:bold 11px ${mono};letter-spacing:1px;color:#ffffff">DÉSIGNATION</td>
      <td class="qcol" width="44" align="center" style="padding:8px 6px;font:bold 11px ${mono};color:#ffffff">QTÉ</td>
      <td width="112" align="right" style="padding:8px 10px;font:bold 11px ${mono};letter-spacing:1px;color:#ffffff">MONTANT</td>
    </tr>
    ${lineItem(spec, String(q.qty), money(subtotal))}
    ${lineItem('Raccordement de plomberie', '1', '<span style="color:' + blue + ';font-size:12px;letter-spacing:1px">INCLUS</span>')}
    ${lineItem('Mise en marche et essais', '1', '<span style="color:' + blue + ';font-size:12px;letter-spacing:1px">INCLUS</span>')}
    ${lineItem('Inspection finale de conformité', '1', '<span style="color:' + blue + ';font-size:12px;letter-spacing:1px">INCLUS</span>')}
    <tr>
      <td colspan="2" align="right" style="padding:12px 8px;border-top:2px solid ${navy};font:bold 11px ${mono};letter-spacing:1px;color:${navy}">TOTAL AVANT TAXES</td>
      <td align="right" style="padding:11px 10px;border-top:2px solid ${navy};font:bold 19px/1.2 ${mono};color:${navy};white-space:nowrap">${money(subtotal)}</td>
    </tr>
  </table>
</td></tr>

<tr><td class="pad" style="padding:0 28px 4px">
  ${sectionTitle('Garantie incluse')}
  <table ${table} style="border:1px solid ${navy}"><tr>
    <td width="33%" align="center" style="padding:12px 6px"><div style="font:bold 20px/1 ${mono};color:${navy}">8 ANS</div><div style="font:12px/1.3 ${sans};color:${gray};margin-top:5px">sur la cuve</div></td>
    <td width="33%" align="center" style="padding:12px 6px;border-left:1px solid ${navy}"><div style="font:bold 20px/1 ${mono};color:${navy}">1 AN</div><div style="font:12px/1.3 ${sans};color:${gray};margin-top:5px">sur les pièces</div></td>
    <td width="33%" align="center" style="padding:12px 6px;border-left:1px solid ${navy}"><div style="font:bold 20px/1 ${mono};color:${navy}">1 AN</div><div style="font:12px/1.3 ${sans};color:${gray};margin-top:5px">main-d’œuvre</div></td>
  </tr></table>
  ${q.details ? `${sectionTitle('Notes du client')}<div style="border:1px solid ${rule};background:${tint};padding:12px;font:14px/1.5 ${sans};color:${navy};white-space:pre-wrap;overflow-wrap:anywhere">${escapeText(q.details)}</div>` : ''}
</td></tr>

<tr><td class="pad" style="padding:0 28px 26px">
  <table ${table} style="margin-top:24px;border:2px dashed ${blue}"><tr><td style="padding:18px 18px 16px">
    <table ${table}><tr>
      <td width="28" valign="top" style="padding:2px 10px 0 0"><div style="width:16px;height:16px;border:2px solid ${navy}">&nbsp;</div></td>
      <td valign="top"><div style="font:bold 16px/1.3 ${sans};color:${navy}">Bon pour accord</div>
      <div style="font:14px/1.5 ${sans};color:${gray};margin-top:3px">Approuvez cette estimation en un clic. Nous vous confirmerons ensuite la date d’installation par téléphone ou par courriel.</div></td>
    </tr></table>
    <table ${table} style="margin-top:16px"><tr><td align="center" bgcolor="${blue}">
      <a href="${href}" target="_blank" rel="noopener noreferrer" style="display:block;padding:15px 12px;font:bold 17px/1.25 ${sans};color:#ffffff;text-decoration:none;">Accepter la soumission</a>
    </td></tr></table>
    <p style="margin:11px 0 0;font:13px/1.45 ${sans};color:${gray};text-align:center">Si le bouton ne répond pas, <a href="${href}" target="_blank" rel="noopener noreferrer" style="color:${blue};font-weight:bold;text-decoration:underline">ouvrez ce lien</a>.</p>
  </td></tr></table>
</td></tr>

<tr><td class="pad" style="padding:22px 28px 20px;border-top:2px solid ${navy}">
  <table ${table}><tr>
    <td class="f" width="50%" valign="top" style="padding-right:18px"><div style="font:bold 17px/1.3 ${sans};color:${navy}">Bluemoon Plumbing</div><div style="font:bold 11px/1.3 ${mono};letter-spacing:1.2px;color:${blue};margin-top:4px">PLOMBERIE · CHAUFFE-EAU</div></td>
    <td class="f" width="50%" align="right" valign="top" style="padding-left:18px;font:13px/1.5 ${sans};color:${gray}">Une question? Écrivez-nous à<br><a href="mailto:${contact}" style="color:${blue};font-weight:bold">${contact}</a><br>ou répondez à ce courriel.</td>
  </tr></table>
</td></tr>

<tr><td bgcolor="${navy}" class="pad" style="padding:10px 28px;font:11px/1.4 ${mono};letter-spacing:1px;color:#ffffff">ESTIMATION ${number} · VALIDE JUSQU’AU ${validUntil.toUpperCase()}</td></tr>

</table></td></tr></table>
${q.openPixelUrl ? `<img src="${escapeHref(q.openPixelUrl)}" width="1" height="1" alt="" style="display:block;width:1px;height:1px;border:0;margin:0">` : ''}
</body></html>`
}
