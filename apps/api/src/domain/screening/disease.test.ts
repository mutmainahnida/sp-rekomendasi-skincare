import { describe, expect, it } from "vitest"
import { DISEASES, RED_FLAG_SYMPTOMS, TOTAL_SYMPTOMS } from "./disease"

describe("DISEASES", () => {
  it("has 9 diseases (J5's P1-P9)", () => {
    expect(DISEASES).toHaveLength(9)
    expect(DISEASES.map((d) => d.code)).toEqual([
      "P1", "P2", "P3", "P4", "P5", "P6", "P7", "P8", "P9",
    ])
  })

  it("every disease has at least one symptom", () => {
    for (const disease of DISEASES) {
      expect(disease.symptoms.length).toBeGreaterThan(0)
    }
  })

  it("covers all 26 symptoms across the 9 rules (J5 Table 3)", () => {
    const covered = new Set(DISEASES.flatMap((d) => d.symptoms))
    expect(covered.size).toBe(TOTAL_SYMPTOMS)
  })
})

describe("RED_FLAG_SYMPTOMS", () => {
  it("matches the plan's 4 red-flag symptoms", () => {
    expect(RED_FLAG_SYMPTOMS).toEqual(["G15", "G23", "G24", "G26"])
  })

  it("every red flag is a real symptom used by at least one rule", () => {
    const covered = new Set(DISEASES.flatMap((d) => d.symptoms))
    for (const flag of RED_FLAG_SYMPTOMS) {
      expect(covered.has(flag)).toBe(true)
    }
  })
})
