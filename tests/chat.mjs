import assert from "node:assert/strict"
import { test } from "node:test"
import { generateResponse } from "../lib/chat-answers.ts"

test("electric water heater question is not treated as electrical danger", () => {
  const reply = generateResponse("Mon chauffe-eau électrique ne chauffe plus")
  assert.doesNotMatch(reply, /étincelles|odeur de brûlé.*panneau/i)
  assert.match(reply, /âge a votre chauffe-eau|pas d eau chaude|fuite/i)
})

test("il coule triggers active leak guidance without keyword gate", () => {
  const reply = generateResponse("il coule")
  assert.match(reply, /Restez à l’écart de l’eau/)
})

test("étincelles and disjoncteur are electrical danger", () => {
  assert.match(generateResponse("J'ai des étincelles près du chauffe-eau"), /étincelles|brûlé/)
  assert.match(generateResponse("mon disjoncteur saute"), /disjoncteur|professionnel/i)
})

test("eau au sol is urgent leak", () => {
  assert.match(generateResponse("eau au sol dans le sous-sol"), /Restez à l’écart de l’eau/)
})

test("routine pan and capacity questions are not leak reports or pricing requests", () => {
  assert.match(generateResponse("Le bac de rétention est-il inclus?"), /Le bac recueille/)
  assert.match(generateResponse("Combien de gallons choisir?"), /40 gallons/)
  assert.match(generateResponse("Mon chauffe-eau fuit, combien ça coûte?"), /Restez à l’écart de l’eau/)
  assert.match(generateResponse("Plus d’eau chaude, pas de fuite"), /Quel âge/)
})

test("gas water heater requests are declined as out of scope", () => {
  const reply = generateResponse("Mon chauffe-eau au gaz ne chauffe plus")
  assert.match(reply, /électriques résidentiels seulement/)
  assert.doesNotMatch(reply, /nos techniciens|Contactez-nous demain/i)
})

test("pool and fuel requests are outside residential electric service", () => {
  for (const item of ["chauffe piscine", "chauffe-eau au propane", "au gaz"]) {
    assert.match(generateResponse(item), /réservé aux chauffe-eau électriques résidentiels/)
  }
})

test("contact within 24h is guaranteed", () => {
  const reply = generateResponse("Quand va-t-on me contacter?")
  assert.match(reply, /garantissons un contact sous 24 h/)
  assert.doesNotMatch(reply, /vise un premier contact/)
})

test("quote timing separates 24h contact from submission availability", () => {
  const reply = generateResponse("Quand vais-je recevoir mes soumissions?")
  assert.match(reply, /garantissons un contact sous 24 h/)
  assert.match(reply, /depend des installateurs|dépend des installateurs/i)
})

test("puis-je refuser works without chauffe-eau keyword", () => {
  assert.match(generateResponse("Puis-je refuser?"), /sans engagement/)
})

test("maison does not false-trigger bruit via substring", () => {
  const reply = generateResponse("J'habite une grande maison")
  assert.doesNotMatch(reply, /bourdonnement|cliquetis/)
})

test("compare copy mentions fixed price and haul-away", () => {
  const reply = generateResponse("Est-ce que le prix clé en main peut changer et repartez-vous avec l'ancien?")
  assert.match(reply, /prix est fixe|heures supplémentaires/i)
  assert.match(reply, /repartez avec mon ancien chauffe-eau/i)
})

test("no dispatch or our-tech promises", () => {
  const leak = generateResponse("fuite active urgence")
  assert.doesNotMatch(leak, /nos techniciens|Contactez-nous en urgence/i)
  assert.match(leak, /ne dépêche pas/)
})