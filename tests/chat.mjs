import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

const root = join(import.meta.dirname, "..")

function read(rel) {
  return readFileSync(join(root, rel), "utf8")
}

test("chat route removes FAQ_KNOWLEDGE and dispatch-style copy", () => {
  const route = read("app/api/chat/route.ts")
  const widget = read("components/chat-widget.tsx")

  assert.doesNotMatch(route, /FAQ_KNOWLEDGE/)
  assert.doesNotMatch(route, /nos techniciens|nos conseillers|nos spécialistes|Nos techniciens/i)
  assert.doesNotMatch(route, /Contactez-nous en urgence|intervention urgente pour|nous dépêch/i)
  assert.match(route, /ne dépêche pas/)
  assert.doesNotMatch(route, /\.includes\(\s*["']son["']\s*\)/)

  assert.match(route, /plomberie d.urgence sans attendre de réponse en ligne/)
  assert.match(route, /jusqu.à 3 soumissions gratuites/)
  assert.match(route, /selon les disponibilités/)
  assert.match(route, /premier contact sous 24 h/)
  assert.match(route, /ne garantit pas le nombre de soumissions/)
  assert.match(route, /RBQ.*CMMTQ/s)
  assert.match(route, /export function generateResponse/)
  assert.match(route, /export function foldAccents/)

  assert.match(widget, /chauffe-eau électriques résidentiels/)
  assert.match(widget, /plateforme de mise en relation/)
})

test("troubleshooting copy leads with age and leak (public FAQ)", () => {
  const route = read("app/api/chat/route.ts")
  assert.match(route, /Quel âge a votre chauffe-eau/)
  assert.match(route, /Est-ce qu.il coule/)
})