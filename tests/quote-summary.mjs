import assert from "node:assert/strict"
import { test } from "node:test"
import { summarizeQuotes } from "../lib/quote-summary.ts"

function event(id, action, createdAt, metadata) {
  return { id, action, page_url: null, created_at: createdAt, metadata }
}

test("quotes group by quote number and follow the furthest step", () => {
  const events = [
    event("1", "lead_saved", "2026-01-01T10:00:00Z", {
      quoteNumber: "RC-100",
      name: "Marie Tremblay",
      email: "marie@example.com",
      phone: "514-555-0100",
      city: "Laval",
      capacity: "60 gal",
      detail: "Remplacement",
    }),
    event("2", "quote_scheduled", "2026-01-01T10:01:00Z", {
      quoteNumber: "RC-100",
      issuer: "bluemoon",
      name: "Marie Tremblay",
      city: "Laval",
    }),
    event("3", "quote_opened", "2026-01-01T12:00:00Z", { quoteNumber: "RC-100", issuer: "bluemoon" }),
    event("4", "quote_opened", "2026-01-01T12:30:00Z", { quoteNumber: "RC-100", issuer: "bluemoon" }),
    event("5", "accept_page", "2026-01-01T13:00:00Z", { quoteNumber: "RC-100", issuer: "bluemoon" }),
    event("6", "accept_ok", "2026-01-01T13:05:00Z", { quoteNumber: "RC-100", issuer: "bluemoon", city: "Laval" }),
  ]

  const [quote] = summarizeQuotes(events)
  assert.equal(quote.quoteNumber, "RC-100")
  assert.equal(quote.issuer, "bluemoon")
  assert.equal(quote.name, "Marie Tremblay")
  assert.equal(quote.email, "marie@example.com")
  assert.equal(quote.phone, "514-555-0100")
  assert.equal(quote.capacity, "60 gal")
  assert.equal(quote.service, "Remplacement")
  assert.equal(quote.sentAt, "2026-01-01T10:01:00Z")
  assert.equal(quote.openedAt, "2026-01-01T12:00:00Z")
  assert.equal(quote.openCount, 2)
  assert.equal(quote.status, "accepted")
  assert.equal(quote.statusAt, "2026-01-01T13:05:00Z")
})

test("lead without a scheduled quote is flagged as not sent and sorted by latest activity", () => {
  const events = [
    event("1", "lead_saved", "2026-01-01T09:00:00Z", { quoteNumber: "RC-200", name: "Paul", email: "paul@example.com" }),
    event("2", "lead_saved", "2026-01-01T11:00:00Z", { quoteNumber: "RC-201", name: "Anne", email: "anne@example.com" }),
    event("3", "quote_scheduled", "2026-01-01T11:01:00Z", { quoteNumber: "RC-201", issuer: "site" }),
    event("4", "quote_opened", "2026-01-01T11:02:00Z", { quoteNumber: "RC-201", issuer: "site" }),
  ]

  const quotes = summarizeQuotes(events)
  assert.deepEqual(
    quotes.map((quote) => [quote.quoteNumber, quote.status, quote.issuer]),
    [
      ["RC-201", "opened", "site"],
      ["RC-200", "no_quote", ""],
    ],
  )
})

test("quote prices come from stored amounts and fall back to the issuer unit price", () => {
  const events = [
    event("1", "lead_saved", "2026-01-01T10:00:00Z", { quoteNumber: "RC-300", capacity: "60 Gal", detail: "Remplacement" }),
    event("2", "quote_scheduled", "2026-01-01T10:01:00Z", {
      quoteNumber: "RC-300",
      issuer: "bluemoon",
      capacity: "60 Gal",
      quantity: "2",
      unitPrice: "1615",
      total: "3230",
    }),
    // Legacy event stored before prices were recorded: only issuer and capacity are known.
    event("3", "quote_scheduled", "2026-01-01T10:02:00Z", {
      quoteNumber: "RCE-301",
      issuer: "site",
      capacity: "60 Gal",
    }),
    // Accepted legacy quote carries the signed total from the accept token.
    event("4", "accept_ok", "2026-01-01T11:00:00Z", {
      quoteNumber: "RCE-302",
      issuer: "site",
      capacity: "40 Gal",
      total: "2998",
    }),
    // Manual pricing rows have no automatic price.
    event("5", "lead_saved", "2026-01-01T09:00:00Z", { quoteNumber: "RC-303", capacity: "Autre", detail: "Réparation" }),
  ]

  const quotes = summarizeQuotes(events)
  const byNumber = Object.fromEntries(quotes.map((quote) => [quote.quoteNumber, quote]))

  assert.equal(byNumber["RC-300"].total, 3230)
  assert.equal(byNumber["RC-300"].unitPrice, 1615)
  assert.equal(byNumber["RC-300"].quantity, 2)

  assert.equal(byNumber["RCE-301"].unitPrice, 1569)
  assert.equal(byNumber["RCE-301"].total, null)
  assert.equal(byNumber["RCE-301"].quantity, null)

  assert.equal(byNumber["RCE-302"].total, 2998)
  assert.equal(byNumber["RCE-302"].unitPrice, 1499)

  assert.equal(byNumber["RC-303"].total, null)
  assert.equal(byNumber["RC-303"].unitPrice, null)
})

test("events without a quote number fall back to email and anonymous noise is ignored", () => {
  const events = [
    event("1", "lead_saved", "2026-01-01T09:00:00Z", { email: "Luc@Example.com", name: "Luc" }),
    event("2", "lead_saved", "2026-01-01T09:05:00Z", { email: "luc@example.com", name: "Luc" }),
    event("3", "quote_opened", "2026-01-01T09:10:00Z", {}),
  ]

  const quotes = summarizeQuotes(events)
  assert.equal(quotes.length, 1)
  assert.equal(quotes[0].email, "Luc@Example.com")
  assert.equal(quotes[0].status, "no_quote")
})
