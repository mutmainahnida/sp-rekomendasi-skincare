import { describe, expect, it } from "vitest"
import { AGE_GROUP_TAGS, type AgeGroup } from "./product"

const AGE_GROUPS: AgeGroup[] = ["remaja", "20an", "30an", "40an", "50plus"]

describe("AGE_GROUP_TAGS", () => {
  it("defines at least one tag for every age group", () => {
    for (const group of AGE_GROUPS) {
      expect(AGE_GROUP_TAGS[group].length).toBeGreaterThan(0)
    }
  })

  it("never lets remaja and 30an share a tag (no anti-aging for teens)", () => {
    const overlap = AGE_GROUP_TAGS.remaja.filter((tag) => AGE_GROUP_TAGS["30an"].includes(tag))
    expect(overlap).toEqual([])
  })

  it("keeps every tag unique across all age groups", () => {
    const allTags = AGE_GROUPS.flatMap((group) => AGE_GROUP_TAGS[group])
    expect(new Set(allTags).size).toBe(allTags.length)
  })
})
