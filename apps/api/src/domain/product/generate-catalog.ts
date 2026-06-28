// Synthetic product catalog generator — Improvement 6b's "100+ product
// rows" for the seed script. Same anti-fabrication stance as Improvement
// 5's training data: none of the 5 source journals publish a real product
// catalog (prices, ratings), so this is documented as synthetic, not
// scraped or invented-as-real.

import { createSeededRandom, PRODUCT_CATEGORIES, type ProductCategory } from "../recommend/recommendation"
import { AGE_GROUP_TAGS, type AgeGroup, type Product } from "./product"

export type { ProductCategory }

const CATEGORY_LABEL: Readonly<Record<ProductCategory, string>> = {
  pembersih: "Facial Wash",
  tabir_surya: "Sunscreen",
  krim_pagi: "Day Cream",
  krim_malam: "Night Cream",
  chemical_peel: "Chemical Peel",
}

// Rough IDR price band per category — wide enough that SAW's price (cost)
// criterion has real spread to rank on.
const PRICE_RANGE: Readonly<Record<ProductCategory, readonly [number, number]>> = {
  pembersih: [30_000, 80_000],
  tabir_surya: [40_000, 120_000],
  krim_pagi: [50_000, 150_000],
  krim_malam: [60_000, 180_000],
  chemical_peel: [100_000, 300_000],
}

export interface CatalogProduct extends Product {
  category: ProductCategory
}

function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)]!
}

function range(rng: () => number, [min, max]: readonly [number, number]): number {
  return Math.round(min + rng() * (max - min))
}

function tagsForAgeGroup(rng: () => number, ageGroup: AgeGroup): string[] {
  const allowed = AGE_GROUP_TAGS[ageGroup]
  const tagCount = 1 + Math.floor(rng() * Math.min(2, allowed.length))
  const shuffled = [...allowed].sort(() => rng() - 0.5)
  return shuffled.slice(0, tagCount)
}

export function generateCatalogProducts(count = 120, seed = 7): CatalogProduct[] {
  const rng = createSeededRandom(seed)
  const ageGroups: readonly AgeGroup[] = ["remaja", "20an", "30an", "40an", "50plus"]

  return Array.from({ length: count }, (_, i) => {
    const category = pick(rng, PRODUCT_CATEGORIES)
    const ageGroup = pick(rng, ageGroups)
    const rating = Math.round((5 + rng() * 4.5) * 10) / 10
    const price = range(rng, PRICE_RANGE[category])

    return {
      id: `catalog-${i + 1}`,
      name: `${CATEGORY_LABEL[category]} #${i + 1}`,
      category,
      tags: tagsForAgeGroup(rng, ageGroup),
      criteria: { rating, price },
    }
  })
}
