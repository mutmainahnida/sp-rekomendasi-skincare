import { describe, expect, it } from "vitest"
import { CERTAINTY_FACTOR, toCertaintyFactor } from "./certainty-factor"

describe("certainty factor scale", () => {
  it("matches the plan's response -> CF table", () => {
    expect(CERTAINTY_FACTOR.ya).toBe(1.0)
    expect(CERTAINTY_FACTOR.mungkin).toBe(0.6)
    expect(CERTAINTY_FACTOR.tidak_tahu).toBe(0.3)
    expect(CERTAINTY_FACTOR.tidak).toBe(0.0)
  })

  it("maps each user response to its certainty factor", () => {
    expect(toCertaintyFactor("ya")).toBe(1.0)
    expect(toCertaintyFactor("mungkin")).toBe(0.6)
    expect(toCertaintyFactor("tidak_tahu")).toBe(0.3)
    expect(toCertaintyFactor("tidak")).toBe(0.0)
  })
})
