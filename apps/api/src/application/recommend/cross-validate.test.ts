import { describe, expect, it } from "vitest"
import { generateSyntheticTrainingData } from "../../domain/recommend/recommendation"
import { kFoldCrossValidate } from "./cross-validate"

describe("kFoldCrossValidate", () => {
  it("produces exactly k fold accuracies, each a valid proportion", () => {
    const data = generateSyntheticTrainingData(200)
    const result = kFoldCrossValidate(data, 5)

    expect(result.foldAccuracies).toHaveLength(5)
    for (const accuracy of result.foldAccuracies) {
      expect(accuracy).toBeGreaterThanOrEqual(0)
      expect(accuracy).toBeLessThanOrEqual(1)
    }
  })

  it("beats J3's 72% baseline on the synthetic dataset (real, learnable signal)", () => {
    // 200 records keeps per-fold counts large enough that the mean lands
    // around 80-82% rather than swinging fold-to-fold on a 100-record set.
    const result = kFoldCrossValidate(generateSyntheticTrainingData(200), 5)
    expect(result.meanAccuracy).toBeGreaterThan(0.75)
  })

  it("is deterministic for a given seed", () => {
    const data = generateSyntheticTrainingData(200)
    const a = kFoldCrossValidate(data, 5, 1)
    const b = kFoldCrossValidate(data, 5, 1)
    expect(a).toEqual(b)
  })
})
