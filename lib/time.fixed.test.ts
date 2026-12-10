import assert from "node:assert/strict"
import { test } from "node:test"
import { fixedMoment, nextCycle } from "./time.ts"

test("new york, london, and tokyo share one summer instant", () => {
  const ny = fixedMoment("2026-07-04", "20:00", "America/New_York")
  const london = fixedMoment("2026-07-05", "01:00", "Europe/London")
  const tokyo = fixedMoment("2026-07-05", "09:00", "Asia/Tokyo")
  assert.equal(ny.utc, Date.parse("2026-07-05T00:00:00.000Z"))
  assert.equal(london.utc, ny.utc)
  assert.equal(tokyo.utc, ny.utc)
  assert.equal(ny.adjustment, "none")
  assert.equal(london.adjustment, "none")
  assert.equal(tokyo.adjustment, "none")
})

test("winter offsets stay on the chosen zone", () => {
  assert.equal(fixedMoment("2026-01-15", "09:00", "Asia/Tokyo").utc, Date.parse("2026-01-15T00:00:00.000Z"))
  assert.equal(fixedMoment("2026-01-15", "12:00", "Europe/London").utc, Date.parse("2026-01-15T12:00:00.000Z"))
  assert.equal(fixedMoment("2026-01-15", "07:00", "America/New_York").utc, Date.parse("2026-01-15T12:00:00.000Z"))
})

test("a skipped spring time moves forward to the next valid clock time", () => {
  const ny = fixedMoment("2026-03-08", "02:30", "America/New_York")
  assert.equal(ny.adjustment, "gap")
  assert.equal(ny.utc, Date.parse("2026-03-08T07:30:00.000Z"))
  const london = fixedMoment("2026-03-29", "01:30", "Europe/London")
  assert.equal(london.adjustment, "gap")
  assert.equal(london.utc, Date.parse("2026-03-29T01:30:00.000Z"))
})

test("a repeated fall time uses the earlier instant", () => {
  const ny = fixedMoment("2026-11-01", "01:30", "America/New_York")
  assert.equal(ny.adjustment, "overlap")
  assert.equal(ny.utc, Date.parse("2026-11-01T05:30:00.000Z"))
  const london = fixedMoment("2026-10-25", "01:30", "Europe/London")
  assert.equal(london.adjustment, "overlap")
  assert.equal(london.utc, Date.parse("2026-10-25T00:30:00.000Z"))
})

test("monthly and yearly repeats clamp to a real calendar day", () => {
  const month = nextCycle("2026-01-31", "09:00", "America/New_York", "month", [], fixedMoment("2026-01-31", "09:00", "America/New_York").utc + 1000)
  assert.equal(month, fixedMoment("2026-02-28", "09:00", "America/New_York").utc)
  const year = nextCycle("2024-02-29", "09:00", "UTC", "year", [], fixedMoment("2024-02-29", "09:00", "UTC").utc + 1000)
  assert.equal(year, fixedMoment("2025-02-28", "09:00", "UTC").utc)
})

test("a daily reset follows the chosen clock time across daylight saving", () => {
  const next = nextCycle("2026-03-07", "02:30", "America/New_York", "day", [], fixedMoment("2026-03-07", "02:30", "America/New_York").utc + 1000)
  assert.equal(next, fixedMoment("2026-03-08", "02:30", "America/New_York").utc)
})

test("selected weekdays skip the days that were not chosen", () => {
  const next = nextCycle("2026-07-06", "15:00", "Asia/Tokyo", "week", [5, 0], Date.parse("2026-07-01T00:00:00.000Z"))
  assert.equal(next, fixedMoment("2026-07-10", "15:00", "Asia/Tokyo").utc)
})
