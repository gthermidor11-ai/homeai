import assert from "node:assert/strict"
import { test } from "node:test"
import { classifyVisit } from "../lib/visit-source.ts"

test("ad click ids count as ads", () => {
  assert.equal(classifyVisit("?gclid=abc", ""), "ads")
  assert.equal(classifyVisit("gbraid=1", "https://www.google.com/"), "ads")
  assert.equal(classifyVisit("?utm_medium=cpc", ""), "ads")
})

test("search referrers without an ad click count as organic", () => {
  assert.equal(classifyVisit("", "https://www.google.com/search?q=chauffe"), "organic")
  assert.equal(classifyVisit("", "https://www.bing.com/search?q=tank"), "organic")
})

test("own site and empty referrers count as direct", () => {
  assert.equal(classifyVisit("", ""), "direct")
  assert.equal(classifyVisit("", "https://www.remplacementchauffeeau.ca/laval"), "direct")
})

test("other sites count as referral", () => {
  assert.equal(classifyVisit("", "https://example.com/article"), "referral")
})
