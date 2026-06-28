// Crisp SAW (Simple Additive Weighting) ranking — Improvement 3b.
// Benefit criteria normalize as value/max; cost criteria as min/value.
// Score = sum(weight * normalized value). See
// pustaka/03-improvement-plan.md Improvement 3b.

import type { Product } from "../../domain/product/product"

export type CriterionType = "benefit" | "cost"

export interface Criterion {
  key: string
  weight: number
  type: CriterionType
}

export interface RankedProduct {
  id: string
  name: string
  score: number
}

function normalize(type: CriterionType, value: number, valuesForCriterion: number[]): number {
  if (type === "benefit") {
    const max = Math.max(...valuesForCriterion)
    return max === 0 ? 0 : value / max
  }
  const min = Math.min(...valuesForCriterion)
  return value === 0 ? 0 : min / value
}

export function rankProducts(products: Product[], criteria: Criterion[]): RankedProduct[] {
  const valuesByKey = new Map(criteria.map((c) => [c.key, products.map((p) => p.criteria[c.key] ?? 0)]))

  return products
    .map((product) => {
      const score = criteria.reduce((total, criterion) => {
        const value = product.criteria[criterion.key] ?? 0
        const valuesForCriterion = valuesByKey.get(criterion.key)!
        return total + criterion.weight * normalize(criterion.type, value, valuesForCriterion)
      }, 0)
      return { id: product.id, name: product.name, score }
    })
    .sort((a, b) => b.score - a.score)
}
