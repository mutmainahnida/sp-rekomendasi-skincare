// Improvement 6d — orchestrator wiring Stage 1 -> 2 -> 3 exactly as the
// pipeline diagram in pustaka/03-improvement-plan.md Improvement 6d.

import { describe, expect, it } from "vitest"
import type { CatalogProduct } from "../../domain/product/generate-catalog"
import type { Criterion } from "../product/rank-products"
import { runPipeline } from "./run-pipeline"

const CATALOG: CatalogProduct[] = [
  { id: "p1", name: "Gentle Cleanser", category: "pembersih", tags: ["hydration", "mild-actives"], criteria: { rating: 8, price: 50_000 } },
  { id: "p2", name: "Peel Pro", category: "chemical_peel", tags: ["hydration"], criteria: { rating: 9, price: 200_000 } },
]

const CRITERIA: Criterion[] = [
  { key: "rating", weight: 0.6, type: "benefit" },
  { key: "price", weight: 0.4, type: "cost" },
]

// Berminyak rule's chars per rules.ts — see classify-skin-type.test.ts for the
// same fixture pattern.
const OILY_ANSWERS = { C05: 1, C07: 1, C08: 1, C11: 1, C26: 1 }

describe("runPipeline", () => {
  it("stops at screening when a red-flag symptom is present, never reaching Stage 3", () => {
    const result = runPipeline({
      answers: OILY_ANSWERS,
      symptoms: ["G23"],
      ageGroup: "20an",
      catalog: CATALOG,
      criteria: CRITERIA,
    })

    expect(result.stopped).toBe(true)
    expect(result.screening.tier).toBe("WARNING")
    expect(result.screening.redFlags).toContain("G23")
    if (!result.stopped) throw new Error("unreachable")
  })

  it("runs all 3 stages and returns skin type, screening, ranked products, routine, cautions when CLEAR", () => {
    const result = runPipeline({
      answers: OILY_ANSWERS,
      symptoms: ["G9", "G16", "G17", "G19"],
      ageGroup: "20an",
      catalog: CATALOG,
      criteria: CRITERIA,
    })

    expect(result.stopped).toBe(false)
    if (result.stopped) throw new Error("unreachable")
    expect(result.skinType.length).toBeGreaterThan(0)
    expect(result.screening.tier).toBe("CLEAR")
    expect(result.ranked.length).toBeGreaterThan(0)
    expect(result.ranked.length).toBeLessThanOrEqual(5)
    expect(result.cautions.some((c) => c.includes("Chemical peel"))).toBe(true)
  })

  it("age-filters the catalog before ranking, so out-of-age products never appear", () => {
    const remajaOnly: CatalogProduct[] = [
      { id: "p3", name: "Anti-aging Cream", category: "krim_malam", tags: ["anti-aging"], criteria: { rating: 9, price: 100_000 } },
    ]
    const result = runPipeline({
      answers: OILY_ANSWERS,
      symptoms: ["G9", "G16", "G17", "G19"],
      ageGroup: "remaja",
      catalog: remajaOnly,
      criteria: CRITERIA,
    })

    expect(result.stopped).toBe(false)
    if (result.stopped) throw new Error("unreachable")
    expect(result.ranked).toHaveLength(0)
  })

  it("caps ranked output at top 5 products", () => {
    const many: CatalogProduct[] = Array.from({ length: 8 }, (_, i) => ({
      id: `c${i}`,
      name: `Cleanser ${i}`,
      category: "pembersih" as const,
      tags: ["hydration"],
      criteria: { rating: 5 + i, price: 50_000 },
    }))
    const result = runPipeline({
      answers: OILY_ANSWERS,
      symptoms: ["G9", "G16", "G17", "G19"],
      ageGroup: "20an",
      catalog: many,
      criteria: CRITERIA,
    })

    expect(result.stopped).toBe(false)
    if (result.stopped) throw new Error("unreachable")
    expect(result.ranked).toHaveLength(5)
  })
})
