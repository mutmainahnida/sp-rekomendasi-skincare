import { describe, expect, it } from "vitest"
import { classifyDisease, screenDisease } from "./screen-disease"

describe("classifyDisease", () => {
  it("matches J5's worked-example arithmetic for Eksim/Scabies/Furunkel/Jamur", () => {
    // J5 worked example (pustaka/01-journals.md, PDF p.208-209): symptoms
    // G1 (Gatal), G2 (Bercak merah), G6 (Bernanah). Laplace m-estimate with
    // n=1, m=26, p=1/9 per disease's single rule-record.
    // P1 Eksim {G1,G9,G3,G10,G5,G6,G7}: G1 present, G2 absent, G6 present.
    // The paper's own Table 5 prints Eksim's product as 0.000024655 (an
    // extra digit) even though its own factors — reused verbatim for
    // Scabies — multiply to 0.00024655. We assert the correct (de-typo'd)
    // product, since Eksim and Scabies/Jamur share the same present/absent
    // pattern (2 present, 1 absent) and must therefore be equal.
    const result = classifyDisease(["G1", "G2", "G6"])
    const byCode = new Map(result.map((r) => [r.disease.code, r.probability]))

    expect(byCode.get("P1")).toBeCloseTo(0.00024655, 6) // Eksim
    expect(byCode.get("P2")).toBeCloseTo(0.00024655, 6) // Scabies (paper-matched)
    expect(byCode.get("P3")).toBeCloseTo(0.00018314, 6) // Furunkel (paper-matched)
    expect(byCode.get("P5")).toBeCloseTo(0.00024655, 6) // Jamur (paper-matched)
  })

  it("ranks the disease with the most matching symptoms highest", () => {
    // G14, G15, G23, G24 belong ONLY to Melanoma's rule (R6) — no other
    // rule contains any of them — so this query unambiguously identifies
    // Melanoma, unlike the paper's own G1/G2/G6 example (which only
    // overlaps Melanoma on G1, tying it with every other single-match
    // disease under the paper's own formula).
    const result = classifyDisease(["G14", "G15", "G23", "G24"])
    expect(result[0]!.disease.code).toBe("P6")
  })

  it("gives an exact full-rule match the highest score among rules of the same size", () => {
    // G11+G12 is Panu's (P4) entire rule and appears in no other rule.
    const result = classifyDisease(["G11", "G12"])
    expect(result[0]!.disease.code).toBe("P4")
  })

  it("returns uniform 1/9 priors when no symptoms are given", () => {
    const result = classifyDisease([])
    for (const { probability } of result) {
      expect(probability).toBeCloseTo(1 / 9, 6)
    }
  })
})

describe("screenDisease", () => {
  it("CLEARs a low-overlap symptom set (top probability < 0.0001)", () => {
    // G9, G16, G17, G19 each belong to a different rule and never co-occur
    // in any single rule, so every disease scores at most 1 hit out of 4.
    const outcome = screenDisease(["G9", "G16", "G17", "G19"])
    expect(outcome.tier).toBe("CLEAR")
    expect(outcome.redFlags).toEqual([])
  })

  it("CAUTIONs the paper's worked example (top probability in 0.0001-0.001)", () => {
    const outcome = screenDisease(["G1", "G2", "G6"])
    expect(outcome.tier).toBe("CAUTION")
  })

  it("WARNINGs on a single highly specific symptom (top probability > 0.001)", () => {
    // G9 (Alergi) belongs only to Eksim's rule.
    const outcome = screenDisease(["G9"])
    expect(outcome.tier).toBe("WARNING")
    expect(outcome.redFlags).toEqual([])
  })

  it("WARNINGs on a red-flag symptom even when probability alone would CLEAR", () => {
    const lowProbability = screenDisease(["G9", "G16", "G17", "G19"])
    expect(lowProbability.tier).toBe("CLEAR")

    const withRedFlag = screenDisease(["G9", "G16", "G17", "G19", "G23"])
    expect(withRedFlag.tier).toBe("WARNING")
    expect(withRedFlag.redFlags).toEqual(["G23"])
  })

  it("stops on red flag regardless of which disease ranks highest", () => {
    const outcome = screenDisease(["G15"])
    expect(outcome.redFlags).toEqual(["G15"])
    expect(outcome.tier).toBe("WARNING")
  })
})
