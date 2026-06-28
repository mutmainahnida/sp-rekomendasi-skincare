import { describe, expect, it } from "vitest"
import type { CatalogProduct } from "../../domain/product/generate-catalog"
import type { RankedProduct } from "../product/rank-products"
import { buildCautions, buildRoutine } from "./build-routine"

const CATALOG: CatalogProduct[] = [
  { id: "cleanser", name: "Gentle Cleanser", category: "pembersih", tags: [], criteria: {} },
  { id: "spf", name: "Daily SPF50", category: "tabir_surya", tags: [], criteria: {} },
  { id: "night", name: "Retinol Night Cream", category: "krim_malam", tags: [], criteria: {} },
  { id: "peel", name: "AHA Peel", category: "chemical_peel", tags: [], criteria: {} },
]

function ranked(...ids: string[]): RankedProduct[] {
  return ids.map((id, i) => ({ id, name: CATALOG.find((p) => p.id === id)!.name, score: 1 - i * 0.1 }))
}

describe("buildRoutine", () => {
  it("puts cleanser and SPF in AM, cleanser and night cream in PM", () => {
    const routine = buildRoutine(ranked("cleanser", "spf", "night"), CATALOG)
    expect(routine.am).toEqual(["Gentle Cleanser", "Daily SPF50"])
    expect(routine.pm).toEqual(["Gentle Cleanser", "Retinol Night Cream"])
  })

  it("leaves a slot empty when no ranked product fits it", () => {
    const routine = buildRoutine(ranked("night"), CATALOG)
    expect(routine.am).toEqual([])
    expect(routine.pm).toEqual(["Retinol Night Cream"])
  })
})

describe("buildCautions", () => {
  it("adds a monitor caution on CAUTION tier", () => {
    expect(buildCautions("CAUTION", ranked("cleanser"), CATALOG)).toHaveLength(1)
  })

  it("adds no caution on CLEAR tier with no chemical peel", () => {
    expect(buildCautions("CLEAR", ranked("cleanser"), CATALOG)).toEqual([])
  })

  it("adds a chemical-peel caution whenever one is ranked, regardless of tier", () => {
    const cautions = buildCautions("CLEAR", ranked("peel"), CATALOG)
    expect(cautions).toHaveLength(1)
    expect(cautions[0]).toMatch(/sparingly/)
  })

  it("combines both cautions when applicable", () => {
    expect(buildCautions("CAUTION", ranked("peel"), CATALOG)).toHaveLength(2)
  })
})
