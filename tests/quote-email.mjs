import assert from "node:assert/strict"
import { test } from "node:test"
import { acceptUrl, createAcceptToken } from "../lib/quote-accept.ts"
import { renderAcceptButton, renderQuote } from "../lib/quote-email.ts"
import { renderSiteQuote } from "../lib/site-quote-email.ts"

const sampleQuote = {
  quoteNumber: "RC-123456",
  name: "Jean Test",
  email: "jean@example.com",
  phone: "5145550100",
  city: "Laval",
  service: "Remplacement",
  description: "40 Gal",
  total: 1515,
  issuedAt: Date.now(),
}

test("both quote emails use a table-based accept link to the accept page", () => {
  process.env.RESEND_API_KEY = "re_test_quote_email"
  const bluemoonToken = createAcceptToken(sampleQuote)
  const siteToken = createAcceptToken({ ...sampleQuote, quoteNumber: "RCE-123456", issuer: "site", total: 1499 })
  assert.ok(bluemoonToken && siteToken)

  const bluemoonUrl = acceptUrl(bluemoonToken)
  const siteUrl = acceptUrl(siteToken)
  const bluemoon = renderQuote({
    name: sampleQuote.name,
    email: sampleQuote.email,
    phone: sampleQuote.phone,
    city: sampleQuote.city,
    service: sampleQuote.service,
    capacity: "40 Gal",
    quoteNumber: sampleQuote.quoteNumber,
    qty: 1,
    unitPrice: 1515,
    acceptUrl: bluemoonUrl,
  })
  const site = renderSiteQuote({
    name: sampleQuote.name,
    email: sampleQuote.email,
    phone: sampleQuote.phone,
    city: sampleQuote.city,
    capacity: "40 Gal",
    service: sampleQuote.service,
    quoteNumber: "RCE-123456",
    qty: 1,
    unitPrice: 1499,
    acceptUrl: siteUrl,
  })

  for (const html of [bluemoon, site]) {
    assert.match(html, /bgcolor="#0(?:87|e7)/)
    assert.match(html, /<a href="https:\/\/www\.remplacementchauffeeau\.ca\/soumission\/accepter\?t=[^"]+" target="_blank"/)
    assert.match(html, />Accepter la soumission</)
    assert.match(html, />ouvrez ce lien</)
    assert.doesNotMatch(html, /overflow:\s*hidden/)
  }
})

test("accept button helper keeps the accept URL in the href", () => {
  const url = acceptUrl("payload.signature")
  const html = renderAcceptButton(url, "#0871cb")
  assert.match(html, /href="https:\/\/www\.remplacementchauffeeau\.ca\/soumission\/accepter\?t=payload\.signature"/)
})