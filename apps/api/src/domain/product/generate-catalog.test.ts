import { describe, expect, it } from "vitest"
import { AGE_GROUP_TAGS } from "./product"
import { generateCatalogProducts } from "./generate-catalog"

describe("generateCatalogProducts", () => {
  it("generates the requested number of products", () => {
    expect(generateCatalogProducts(120)).toHaveLength(120)
  })

  it("is deterministic for a given seed", () => {
    const a = generateCatalogProducts(50, 7)
    const b = generateCatalogProducts(50, 7)
    expect(a).toEqual(b)
  })

  it("produces a different catalog for a different seed", () => {
    const a = generateCatalogProducts(50, 7)
    const b = generateCatalogProducts(50, 8)
    expect(a).not.toEqual(b)
  })

  it("gives every product at least one valid age-group tag", () => {
    const allTags = Object.values(AGE_GROUP_TAGS).flat()
    for (const product of generateCatalogProducts(120)) {
      expect(product.tags.length).toBeGreaterThan(0)
      for (const tag of product.tags) expect(allTags).toContain(tag)
    }
  })

  it("gives every product a positive rating and price", () => {
    for (const product of generateCatalogProducts(120)) {
      expect(product.criteria.rating).toBeGreaterThan(0)
      expect(product.criteria.price).toBeGreaterThan(0)
    }
  })

  it("covers all 5 categories across a large enough sample", () => {
    const categories = new Set(generateCatalogProducts(200).map((p) => p.category))
    expect(categories.size).toBe(5)
  })
})
