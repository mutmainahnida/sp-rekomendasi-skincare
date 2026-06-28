import { describe, expect, it } from "vitest"
import { CHARACTERISTICS } from "./characteristics"
import { RULES } from "./rules"

describe("unified skin-type KB", () => {
  it("has exactly 27 unique characteristics", () => {
    expect(CHARACTERISTICS).toHaveLength(27)
    expect(new Set(CHARACTERISTICS.map((c) => c.code)).size).toBe(27)
  })

  it("traces every characteristic to at least one source journal", () => {
    for (const c of CHARACTERISTICS) {
      expect(c.source.j1 ?? c.source.j2).toBeTruthy()
    }
  })

  it("defines one rule per of the 5 cross-validated skin types", () => {
    expect(RULES).toHaveLength(5)
    expect(new Set(RULES.map((r) => r.type)).size).toBe(5)
  })

  it("covers all 27 characteristics exactly once across the rule set", () => {
    const used = RULES.flatMap((r) => r.chars)
    expect(new Set(used).size).toBe(27)
    expect(used).toHaveLength(27)
  })
})
