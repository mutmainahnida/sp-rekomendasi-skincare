import { describe, expect, it } from "vitest"
import {
  PRODUCT_CATEGORIES,
  PRICE_TIERS,
  VARIANT_TIERS,
  QUANTITY_TIERS,
  RECOMMENDATION_LABELS,
  SKIN_TYPES,
  generateSyntheticTrainingData,
} from "./recommendation"

describe("recommendation category tables", () => {
  it("matches J3's 5 product categories named in the source text", () => {
    expect(PRODUCT_CATEGORIES).toEqual(["pembersih", "tabir_surya", "krim_pagi", "krim_malam", "chemical_peel"])
  })

  it("exposes exactly J3's 2 output classes", () => {
    expect(RECOMMENDATION_LABELS).toEqual(["baik", "tidak_baik"])
  })

  it("reuses the 5 cross-validated skin types from Improvement 1 as a feature", () => {
    expect(new Set(SKIN_TYPES).size).toBe(5)
  })
})

describe("generateSyntheticTrainingData", () => {
  it("generates the requested number of records", () => {
    expect(generateSyntheticTrainingData(100)).toHaveLength(100)
  })

  it("is deterministic for a given seed", () => {
    const a = generateSyntheticTrainingData(50, 7)
    const b = generateSyntheticTrainingData(50, 7)
    expect(a).toEqual(b)
  })

  it("produces a different dataset for a different seed", () => {
    const a = generateSyntheticTrainingData(50, 7)
    const b = generateSyntheticTrainingData(50, 8)
    expect(a).not.toEqual(b)
  })

  it("only uses values from the defined category tables", () => {
    for (const r of generateSyntheticTrainingData(100)) {
      expect(PRODUCT_CATEGORIES).toContain(r.productCategory)
      expect(PRICE_TIERS).toContain(r.price)
      expect(VARIANT_TIERS).toContain(r.variant)
      expect(QUANTITY_TIERS).toContain(r.quantity)
      expect(SKIN_TYPES).toContain(r.skinType)
      expect(RECOMMENDATION_LABELS).toContain(r.label)
    }
  })

  it("produces both output labels (not degenerate)", () => {
    const labels = new Set(generateSyntheticTrainingData(100).map((r) => r.label))
    expect(labels.size).toBe(2)
  })
})
