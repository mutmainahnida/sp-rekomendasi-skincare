import { describe, expect, it } from "vitest"
import type { TrainingRecord } from "../../domain/recommend/recommendation"
import { classifyRecommendation, predictRecommendation, trainNaiveBayes } from "./classify-recommendation"

// 8 records, single varying feature (productCategory); every other feature
// holds the same value across ALL 8 records regardless of label, so those
// factors are identical between labels and cancel exactly under
// normalization (and priors are 4/8 = 4/8, cancelling too). The hand-worked
// arithmetic below therefore reduces to the productCategory likelihood
// alone — see the comment above EIGHT_RECORD_SET for the derivation.
const CONSTANT = { price: "sedang", variant: "varian_1", quantity: "sedang", skinType: "Normal" } as const

const EIGHT_RECORD_SET: TrainingRecord[] = [
  ...Array.from({ length: 3 }, () => ({ productCategory: "pembersih", ...CONSTANT, label: "baik" }) as TrainingRecord),
  { productCategory: "tabir_surya", ...CONSTANT, label: "baik" },
  { productCategory: "pembersih", ...CONSTANT, label: "tidak_baik" },
  ...Array.from({ length: 3 }, () => ({ productCategory: "tabir_surya", ...CONSTANT, label: "tidak_baik" }) as TrainingRecord),
]

describe("predictRecommendation", () => {
  it("matches hand-computed Laplace m-estimate arithmetic", () => {
    // P(pembersih|baik)      = (3+1)/(4+5) = 4/9   [5 product categories]
    // P(pembersih|tidak_baik)= (1+1)/(4+5) = 2/9
    // All other features are constant across the whole dataset, so their
    // per-label factors are identical and cancel under normalization, as
    // do the priors (4/8 = 4/8). probability(baik) = (4/9)/(4/9+2/9) = 2/3.
    const model = trainNaiveBayes(EIGHT_RECORD_SET)
    const result = predictRecommendation(model, { productCategory: "pembersih", ...CONSTANT })

    expect(result[0]).toMatchObject({ label: "baik" })
    expect(result[0]!.probability).toBeCloseTo(2 / 3, 6)
    expect(result[1]!.probability).toBeCloseTo(1 / 3, 6)
  })

  it("returns probabilities that sum to 1", () => {
    const model = trainNaiveBayes(EIGHT_RECORD_SET)
    const result = predictRecommendation(model, { productCategory: "krim_pagi", ...CONSTANT })
    const total = result.reduce((sum, r) => sum + r.probability, 0)
    expect(total).toBeCloseTo(1, 6)
  })

  it("stays finite for a categorical value never seen in training", () => {
    const model = trainNaiveBayes(EIGHT_RECORD_SET)
    const result = predictRecommendation(model, { productCategory: "pembersih", ...CONSTANT, skinType: "Sensitif" })
    for (const { probability } of result) {
      expect(Number.isFinite(probability)).toBe(true)
    }
  })
})

describe("classifyRecommendation", () => {
  it("is equivalent to training then predicting", () => {
    const direct = predictRecommendation(trainNaiveBayes(EIGHT_RECORD_SET), { productCategory: "pembersih", ...CONSTANT })
    const convenience = classifyRecommendation(EIGHT_RECORD_SET, { productCategory: "pembersih", ...CONSTANT })
    expect(convenience).toEqual(direct)
  })
})
