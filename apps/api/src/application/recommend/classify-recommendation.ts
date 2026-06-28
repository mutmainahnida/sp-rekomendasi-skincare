// Categorical Naive Bayes for the J3-style recommendation classifier —
// Improvement 5. Same Laplace m-estimate shape as Improvement 4's disease
// screen (count+1 over labelCount+categoryCount), but here probabilities
// are normalized across the 2 output labels since there's no fixed
// probability-threshold table to preserve (unlike Improvement 4's tiers).
// See pustaka/03-improvement-plan.md Improvement 5.

import {
  PRICE_TIERS,
  PRODUCT_CATEGORIES,
  QUANTITY_TIERS,
  RECOMMENDATION_LABELS,
  SKIN_TYPES,
  VARIANT_TIERS,
  type RecommendationLabel,
  type TrainingRecord,
} from "../../domain/recommend/recommendation"

type Features = Omit<TrainingRecord, "label">
type FeatureKey = keyof Features

const CATEGORY_COUNT: Record<FeatureKey, number> = {
  productCategory: PRODUCT_CATEGORIES.length,
  price: PRICE_TIERS.length,
  variant: VARIANT_TIERS.length,
  quantity: QUANTITY_TIERS.length,
  skinType: SKIN_TYPES.length,
}

const FEATURE_KEYS = Object.keys(CATEGORY_COUNT) as FeatureKey[]

function emptyLabelCounts(): Record<RecommendationLabel, number> {
  return { baik: 0, tidak_baik: 0 }
}

export interface NaiveBayesModel {
  total: number
  labelCounts: Record<RecommendationLabel, number>
  featureCounts: Record<FeatureKey, Map<string, Record<RecommendationLabel, number>>>
}

export function trainNaiveBayes(records: TrainingRecord[]): NaiveBayesModel {
  const labelCounts = emptyLabelCounts()
  const featureCounts: NaiveBayesModel["featureCounts"] = {
    productCategory: new Map(),
    price: new Map(),
    variant: new Map(),
    quantity: new Map(),
    skinType: new Map(),
  }

  for (const record of records) {
    labelCounts[record.label]++
    for (const key of FEATURE_KEYS) {
      const value = String(record[key])
      const counts = featureCounts[key].get(value) ?? emptyLabelCounts()
      counts[record.label]++
      featureCounts[key].set(value, counts)
    }
  }

  return { total: records.length, labelCounts, featureCounts }
}

export interface RecommendationMatch {
  label: RecommendationLabel
  probability: number
}

export function predictRecommendation(model: NaiveBayesModel, input: Features): RecommendationMatch[] {
  const scores = RECOMMENDATION_LABELS.map((label) => {
    const prior = model.labelCounts[label] / model.total
    const likelihood = FEATURE_KEYS.reduce((product, key) => {
      const value = String(input[key])
      const matches = model.featureCounts[key].get(value)?.[label] ?? 0
      return product * ((matches + 1) / (model.labelCounts[label] + CATEGORY_COUNT[key]))
    }, 1)
    return { label, score: prior * likelihood }
  })

  const total = scores.reduce((sum, s) => sum + s.score, 0)
  return scores
    .map(({ label, score }) => ({ label, probability: total === 0 ? 0 : score / total }))
    .sort((a, b) => b.probability - a.probability)
}

export function classifyRecommendation(records: TrainingRecord[], input: Features): RecommendationMatch[] {
  return predictRecommendation(trainNaiveBayes(records), input)
}
