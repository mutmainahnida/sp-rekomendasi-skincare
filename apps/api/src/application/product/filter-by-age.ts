// Age categorical filter — Improvement 3a.
// See pustaka/03-improvement-plan.md Improvement 3a.

import { AGE_GROUP_TAGS, type AgeGroup, type Product } from "../../domain/product/product"

export function filterByAge(products: Product[], ageGroup: AgeGroup): Product[] {
  const allowedTags = AGE_GROUP_TAGS[ageGroup]
  return products.filter((product) => product.tags.some((tag) => allowedTags.includes(tag)))
}
