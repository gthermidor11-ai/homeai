import assert from "node:assert/strict"
import { test } from "node:test"
import { decideRepairReplace, formTravaux } from "../lib/repair-replace.ts"

test("a swollen tank is an emergency stop, not a quote sort", () => {
  assert.equal(
    decideRepairReplace({ deformed: true, leak: "no", heat: "ok", age: "unknown" }),
    "emergency",
  )
  assert.equal(formTravaux("emergency"), "")
})

test("a leaking tank points to replacement", () => {
  assert.equal(
    decideRepairReplace({ deformed: false, leak: "yes", heat: "ok", age: "under10" }),
    "replace",
  )
  assert.equal(formTravaux("replace"), "remplacement")
})

test("an older tank that no longer heats well points to replacement", () => {
  assert.equal(
    decideRepairReplace({ deformed: false, leak: "no", heat: "none", age: "10plus" }),
    "replace",
  )
})

test("a younger tank with no leak points to a repair request", () => {
  assert.equal(
    decideRepairReplace({ deformed: false, leak: "no", heat: "lukewarm", age: "under10" }),
    "repair",
  )
  assert.equal(formTravaux("repair"), "reparation")
})
