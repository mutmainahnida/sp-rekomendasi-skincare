import { describe, expect, it } from "vitest"
import type { Product } from "../../domain/product/product"
import { rankProducts, type Criterion } from "./rank-products"

const CRITERIA: Criterion[] = [
  { key: "rating", weight: 0.6, type: "benefit" },
  { key: "price", weight: 0.4, type: "cost" },
]

const PRODUCTS: Product[] = [
  { id: "a", name: "A", tags: [], criteria: { rating: 8, price: 100_000 } },
  { id: "b", name: "B", tags: [], criteria: { rating: 10, price: 150_000 } },
  { id: "c", name: "C", tags: [], criteria: { rating: 6, price: 50_000 } },
]

describe("rankProducts", () => {
  it("ranks by SAW score, highest first", () => {
    const result = rankProducts(PRODUCTS, CRITERIA)
    expect(result.map((r) => r.id)).toEqual(["c", "b", "a"])
  })

  it("matches the hand-computed SAW scores", () => {
    const result = rankProducts(PRODUCTS, CRITERIA)
    expect(result.find((r) => r.id === "a")!.score).toBeCloseTo(0.68, 5)
    expect(result.find((r) => r.id === "b")!.score).toBeCloseTo(0.7333, 3)
    expect(result.find((r) => r.id === "c")!.score).toBeCloseTo(0.76, 5)
  })

  it("treats a single product as a perfect normalized score", () => {
    const result = rankProducts([PRODUCTS[0]!], CRITERIA)
    expect(result[0]!.score).toBeCloseTo(1.0, 5)
  })

  it("returns an empty ranking for no products", () => {
    expect(rankProducts([], CRITERIA)).toEqual([])
  })
})
