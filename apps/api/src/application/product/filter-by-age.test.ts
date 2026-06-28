import { describe, expect, it } from "vitest"
import type { Product } from "../../domain/product/product"
import { filterByAge } from "./filter-by-age"

function product(id: string, tags: string[]): Product {
  return { id, name: id, tags, criteria: {} }
}

describe("filterByAge", () => {
  it("keeps a remaja product, drops an anti-aging product, for remaja", () => {
    const acne = product("acne", ["acne-treatment"])
    const antiAging = product("retinol-serum", ["anti-aging", "retinol"])
    expect(filterByAge([acne, antiAging], "remaja")).toEqual([acne])
  })

  it("keeps a 50plus repair product, drops an oil-control product, for 50plus", () => {
    const repair = product("repair-cream", ["repair", "spf50"])
    const oilControl = product("oil-gel", ["oil-control"])
    expect(filterByAge([repair, oilControl], "50plus")).toEqual([repair])
  })

  it("keeps a product matching at least one of several tags", () => {
    const mixed = product("combo", ["oil-control", "anti-aging"])
    expect(filterByAge([mixed], "remaja")).toEqual([mixed])
  })

  it("drops a product with no tags at all", () => {
    const untagged = product("mystery", [])
    expect(filterByAge([untagged], "20an")).toEqual([])
  })
})
