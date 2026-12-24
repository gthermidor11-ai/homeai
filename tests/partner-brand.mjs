// Static checks: customer-facing sources must not name a specific plumbing partner.
import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

const root = join(import.meta.dirname, "..")
const partnerIdentity = /chauffe[-\s]*eau[-\s]*sos|chauffeeausos/i

function read(relPath) {
  return readFileSync(join(root, relPath), "utf8")
}

const customerFacingPaths = [
  "components/lead-form.tsx",
  "components/home-page.tsx",
  "components/how-it-works.tsx",
  "components/city-page.tsx",
  "lib/city-data.ts",
  "lib/chat-answers.ts",
  "components/service-area-directory.tsx",
  "components/navigation.tsx",
  "components/partners-page.tsx",
  "components/product-insights.tsx",
  "components/chat-widget.tsx",
  "app/merci/thank-you-client.tsx",
  "app/faq/faq-client.tsx",
  "lib/translations.ts",
]

test("customer-facing UI sources do not name Chauffe-Eau SOS", () => {
  for (const rel of customerFacingPaths) {
    const text = read(rel)
    assert.doesNotMatch(text, partnerIdentity, rel)
  }
})

test("lead wizard keeps neutral verified-partner disclosure (FR and EN)", () => {
  const translations = read("lib/translations.ts")
  assert.match(translations, /disclosure:\s*"[^"]*installateur partenaire vérifié[^"]*jusqu’à 3 soumissions/i)
  assert.match(translations, /disclosure:\s*"[^"]*verified partner installer[^"]*up to 3 free quotes/i)
  assert.doesNotMatch(translations, partnerIdentity)

  const leadForm = read("components/lead-form.tsx")
  assert.match(leadForm, /t\.form\.disclosure/)
  assert.doesNotMatch(leadForm, partnerIdentity)
})

test("thank-you page repeats no-obligation partner disclosure without naming a partner", () => {
  const thankYou = read("app/merci/thank-you-client.tsx")
  assert.doesNotMatch(thankYou, partnerIdentity)
  assert.match(thankYou, /installateurs partenaires vérifiés.*disponibilités.*jusqu’à 3 soumissions/)
  assert.match(thankYou, /verified partner installers.*availability.*up to 3 free quotes/)
  assert.match(thankYou, /t\.hero\.followUp/)
  assert.match(thankYou, /ne confirme pas de rendez-vous.*soumission garantie.*envoi sur place/s)
  assert.match(thankYou, /does not confirm an appointment.*guaranteed quote.*on-site dispatch/s)
})

function confirmationEmailBlock(routeSource) {
  const start = routeSource.indexOf("// Send confirmation email to customer")
  const end = routeSource.indexOf("} catch (confirmError)")
  assert.ok(start > 0 && end > start, "confirmation email block")
  return routeSource.slice(start, end)
}

test("immediate confirmation email stays neutral with 24h contact follow-up", () => {
  const route = read("app/api/submit-lead/route.ts")
  const confirm = confirmationEmailBlock(route)
  assert.doesNotMatch(confirm, partnerIdentity)
  assert.doesNotMatch(confirm, /3x|Guide Gratuit|Buy vs Rent|blobs\.vusercontent/i)
  assert.doesNotMatch(confirm, /confirmer la soumission/i)
  assert.doesNotMatch(confirm, /certifié RBQ|certified RBQ|Certifié RBQ/i)
  assert.match(confirm, /translations\.fr\.hero\.followUp/)
  assert.match(confirm, /translations\.en\.hero\.followUp/)
  assert.match(confirm, /jusqu’à 3 soumissions gratuites/)
  assert.match(confirm, /up to 3 free quotes/)
  assert.match(confirm, /installateurs partenaires vérifiés|installateurs partenaires/)
  assert.match(confirm, /verified partner installers/)
  assert.match(confirm, /R&eacute;capitulatif de votre demande/)
  assert.match(confirm, /Your request summary/)
  assert.match(confirm, /remplacementchauffeeau\.ca/)
  assert.match(confirm, /inforemplacementchauffeeau@gmail\.com/)
})

test("thank-you page has no promotional upsell or priority-line marketing", () => {
  const thankYou = read("app/merci/thank-you-client.tsx")
  const promotion =
    /SoumissionRC|Ligne Prioritaire|Priority Line|OFFRE EXCLUSIVE|EXCLUSIVE OFFER|Guaranteed Savings|Économies Garanties|Tarification Exclusive|Exclusive Pricing|Achat vs Location|Buy vs Rent|tel:\+|APPELER LA LIGNE|CALL PRIORITY|Liberté Totale|Total Freedom|animate-pulse/i
  assert.doesNotMatch(thankYou, promotion)
  assert.doesNotMatch(thankYou, /\bhref="tel:/)
  assert.doesNotMatch(thankYou, /thankYou\.(step|description|whatNext)/)
  assert.doesNotMatch(thankYou, /showContent|checkmarkScale|useEffect/)
})

test("customer email templates in submit-lead do not expose partner identity", () => {
  const route = read("app/api/submit-lead/route.ts")
  const adminStart = route.indexOf("// Send immediate admin notification")
  const adminEnd = route.indexOf("// Schedule priced quote")
  assert.ok(adminStart > 0 && adminEnd > adminStart)
  const customerTemplates = route.slice(0, adminStart) + route.slice(adminEnd)
  assert.doesNotMatch(customerTemplates, partnerIdentity)
})

test("partner page does not publish pack volumes or unit rates", () => {
  const partners = read("components/partners-page.tsx")
  assert.doesNotMatch(partners, />50<|>200</)
  assert.doesNotMatch(partners, /coût unitaire|unit cost/i)
  assert.match(partners, /Aucun tarif public|No public rates/)
})

test("Réparation skips the automated priced install quote email", () => {
  const route = read("app/api/submit-lead/route.ts")
  assert.match(route, /function isRepairRequest/)
  assert.match(route, /manualPricing \? null/)
  assert.match(route, /Skipping priced quote email for repair request/)
  assert.match(route, /if \(quoteHtml\)/)
  assert.match(route, /sec-fetch-site/)
})
