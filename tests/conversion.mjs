// Google Ads lead conversion must fire once per successful API submit, not on thank-you visits.
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

const root = join(import.meta.dirname, "..")

function read(relPath) {
  return readFileSync(join(root, relPath), "utf8")
}

const conversionSendTo = /AW-17876672727\/zmjRCLCroOQbENfBocxC/
const conversionEvent = /gtag\s*\(\s*['"]event['"]\s*,\s*['"]conversion['"]/

test("thank-you page does not fire Google Ads conversion on load or reload", () => {
  const thankYou = read("app/merci/thank-you-client.tsx")
  assert.doesNotMatch(thankYou, conversionSendTo)
  assert.doesNotMatch(thankYou, conversionEvent)
  assert.doesNotMatch(thankYou, /google-ads-conversion/)
  assert.doesNotMatch(thankYou, /next\/script/i)
})

test("lead form fires conversion only after confirmed successful lead API response", () => {
  const leadForm = read("components/lead-form.tsx")
  assert.match(leadForm, /isSuccessfulLeadResponse/)
  assert.match(leadForm, /result\.success === true|success:\s*true/)
  assert.match(leadForm, conversionSendTo)
  assert.match(leadForm, /value:\s*1\.0/)
  assert.match(leadForm, /currency:\s*["']CAD["']/)
  const handleSubmit = leadForm.slice(leadForm.indexOf("const handleSubmit"))
  const trackIdx = handleSubmit.indexOf("trackLeadConversionAndRedirect")
  const successCheckIdx = handleSubmit.indexOf("isSuccessfulLeadResponse(result)")
  assert.ok(trackIdx > successCheckIdx, "conversion must run only after success check")
})

test("lead form uses bounded redirect fallback and does not leak PII into conversion payload", () => {
  const leadForm = read("components/lead-form.tsx")
  assert.match(leadForm, /event_callback:\s*redirect/)
  assert.match(leadForm, /setTimeout\s*\(\s*redirect/)
  assert.match(leadForm, /CONVERSION_REDIRECT_FALLBACK_MS|2000/)

  const trackFn = leadForm.slice(
    leadForm.indexOf("function trackLeadConversionAndRedirect"),
    leadForm.indexOf("export default function LeadForm"),
  )
  assert.doesNotMatch(trackFn, /formData/)
  assert.doesNotMatch(trackFn, /email|phone|postalCode|name/)
})

test("lead form prevents duplicate in-flight submits", () => {
  const leadForm = read("components/lead-form.tsx")
  assert.match(leadForm, /submitInFlightRef/)
  assert.match(leadForm, /submitInFlightRef\.current\s*\|\|\s*isSubmitting/)
})