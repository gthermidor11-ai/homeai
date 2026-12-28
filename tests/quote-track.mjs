import assert from "node:assert/strict"
import { test } from "node:test"
import { adminPasswordConfigured, adminSessionValid, createAdminSession, passwordMatches } from "../lib/admin-auth.ts"
import { openPixelUrl, readOpenToken } from "../lib/quote-track.ts"

test("open pixel token only accepts its own signature", () => {
  process.env.RESEND_API_KEY = "re_test_quote_track"
  const url = new URL(openPixelUrl("RC-123456", "site"))
  const token = url.searchParams.get("t")
  assert.equal(readOpenToken(token)?.quoteNumber, "RC-123456")
  assert.equal(readOpenToken(token)?.issuer, "site")
  assert.equal(readOpenToken(`${token}x`), null)
  assert.match(openPixelUrl("RC-1", "bluemoon"), /\/api\/quote-open\?t=/)
})

test("admin session requires the configured password", () => {
  process.env.ADMIN_PASSWORD = "local-admin-test-password"
  assert.equal(adminPasswordConfigured(), true)
  assert.equal(passwordMatches("wrong-password"), false)
  assert.equal(passwordMatches("local-admin-test-password"), true)
  const session = createAdminSession()
  assert.equal(adminSessionValid(session), true)
  assert.equal(adminSessionValid("1.bad"), false)
})
