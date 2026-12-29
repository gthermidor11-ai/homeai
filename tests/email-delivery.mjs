import assert from "node:assert/strict"
import { readFileSync } from "node:fs"
import { join } from "node:path"
import { test } from "node:test"

const root = join(import.meta.dirname, "..")
const read = (path) => readFileSync(join(root, path), "utf8")

test("lead submission fails closed when Resend rejects the internal notification", () => {
  const route = read("app/api/submit-lead/route.ts")
  assert.match(route, /if \(!process\.env\.RESEND_API_KEY\)/)
  assert.match(route, /if \(adminResult\.error\)/)
  assert.match(route, /EMAIL_DELIVERY_FAILED/)
})

test("partner submission uses the verified sender and handles provider errors privately", () => {
  const route = read("app/api/submit-partner/route.ts")
  assert.match(route, /noreply@remplacementchauffeeau\.ca/)
  assert.match(route, /if \(error\)/)
  assert.match(route, /EMAIL_DELIVERY_FAILED/)
  assert.doesNotMatch(route, /error:\s*error\.message/)
  assert.match(route, /escapeText\(details/)
})

test("delivery check is development-only and targets Resend's simulator", () => {
  const route = read("app/api/email-delivery-check/route.ts")
  assert.match(route, /NODE_ENV === "production"/)
  assert.match(route, /delivered@resend\.dev/)
  assert.doesNotMatch(route, /request\.json\(\)|body\.to|body\.email/)
  assert.match(route, /if \(error\)/)
})
