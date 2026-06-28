// Recommendation classifier KB — Improvement 5. J3's actual 25-record
// training table (Tabel 1) was never digitized past attribute/category
// names in pustaka/01-journals.md — only the 4 attribute names (Jenis
// Produk, Harga, Varian, Jumlah) and the 2 output classes survive
// extraction, not the table's cell values. Reproducing "real" data is
// therefore impossible; PRODUCT_CATEGORIES below is the one category list
// J3 actually names in its text (pembersih/tabir surya/morning+night
// cream/chemical peel) — price/variant/quantity tiers are reconstructed,
// since the paper never discloses their categories either.
//
// generateSyntheticTrainingData() produces a fully synthetic dataset (not
// a 25->100 "expansion" of real records, since no real records are
// available) per the plan's Improvement 5a honesty requirement.

import { RULES, type SkinType } from "../skin-type/rules"

export type ProductCategory = "pembersih" | "tabir_surya" | "krim_pagi" | "krim_malam" | "chemical_peel"
export type PriceTier = "murah" | "sedang" | "mahal"
export type VariantTier = "varian_1" | "varian_2" | "varian_3"
export type QuantityTier = "sedikit" | "sedang" | "banyak"
export type RecommendationLabel = "baik" | "tidak_baik"

export const PRODUCT_CATEGORIES: readonly ProductCategory[] = [
  "pembersih",
  "tabir_surya",
  "krim_pagi",
  "krim_malam",
  "chemical_peel",
]
export const PRICE_TIERS: readonly PriceTier[] = ["murah", "sedang", "mahal"]
export const VARIANT_TIERS: readonly VariantTier[] = ["varian_1", "varian_2", "varian_3"]
export const QUANTITY_TIERS: readonly QuantityTier[] = ["sedikit", "sedang", "banyak"]
export const RECOMMENDATION_LABELS: readonly RecommendationLabel[] = ["baik", "tidak_baik"]
// Reuses Improvement 1's 5 skin types — Improvement 5c's "Stage-1 output as
// feature" requirement is satisfied by this field existing on every record.
export const SKIN_TYPES: readonly SkinType[] = RULES.map((rule) => rule.type)

export interface TrainingRecord {
  productCategory: ProductCategory
  price: PriceTier
  variant: VariantTier
  quantity: QuantityTier
  skinType: SkinType
  label: RecommendationLabel
}

// Deterministic PRNG (mulberry32) so synthetic data and k-fold shuffling
// are reproducible across runs — Math.random() isn't seedable.
export function createSeededRandom(seed: number): () => number {
  let a = seed
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

function pick<T>(rng: () => number, items: readonly T[]): T {
  return items[Math.floor(rng() * items.length)]!
}

function flip(label: RecommendationLabel): RecommendationLabel {
  return label === "baik" ? "tidak_baik" : "baik"
}

// Product categories considered a poor fit for a skin type (chemical peels
// on sensitive skin, rich night cream on oily skin, etc). Gives the
// synthetic dataset real learnable signal instead of pure noise — without
// this, no classifier could beat a coin flip on it.
const POOR_FIT: Readonly<Record<SkinType, readonly ProductCategory[]>> = {
  Sensitif: ["chemical_peel", "tabir_surya", "krim_malam"],
  Berminyak: ["krim_malam", "chemical_peel"],
  Kering: ["chemical_peel", "tabir_surya"],
  Campuran: ["chemical_peel"],
  Normal: [],
}

const NOISE_RATE = 0.08

export function generateSyntheticTrainingData(count = 100, seed = 42): TrainingRecord[] {
  const rng = createSeededRandom(seed)
  const records: TrainingRecord[] = []

  for (let i = 0; i < count; i++) {
    const productCategory = pick(rng, PRODUCT_CATEGORIES)
    const skinType = pick(rng, SKIN_TYPES)
    const baseLabel: RecommendationLabel = POOR_FIT[skinType].includes(productCategory) ? "tidak_baik" : "baik"
    const label = rng() < NOISE_RATE ? flip(baseLabel) : baseLabel

    records.push({
      productCategory,
      price: pick(rng, PRICE_TIERS),
      variant: pick(rng, VARIANT_TIERS),
      quantity: pick(rng, QUANTITY_TIERS),
      skinType,
      label,
    })
  }

  return records
}
