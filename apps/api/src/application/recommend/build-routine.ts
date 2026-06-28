// Derives AM/PM routine slots + cautions from the ranked top-N, purely by
// category tag — Improvement 6d's pipeline output items 4 and 5. No
// ingredient/clinical content is invented here (see the plan's research-gap
// acknowledgment): a chemical peel always gets a "use sparingly" caution
// regardless of skin type, it isn't a dermatological claim.

import type { CatalogProduct } from "../../domain/product/generate-catalog"
import type { ProductCategory } from "../../domain/recommend/recommendation"
import type { RankedProduct } from "../product/rank-products"
import type { ScreeningTier } from "../screening/screen-disease"

export interface Routine {
  am: string[]
  pm: string[]
}

const AM_CATEGORIES: readonly ProductCategory[] = ["pembersih", "tabir_surya", "krim_pagi"]
const PM_CATEGORIES: readonly ProductCategory[] = ["pembersih", "krim_malam"]

function namesByCategory(ranked: RankedProduct[], catalog: CatalogProduct[], categories: readonly ProductCategory[]) {
  const byId = new Map(catalog.map((p) => [p.id, p]))
  return ranked.filter((r) => categories.includes(byId.get(r.id)?.category as ProductCategory)).map((r) => r.name)
}

export function buildRoutine(ranked: RankedProduct[], catalog: CatalogProduct[]): Routine {
  return {
    am: namesByCategory(ranked, catalog, AM_CATEGORIES),
    pm: namesByCategory(ranked, catalog, PM_CATEGORIES),
  }
}

export function buildCautions(tier: ScreeningTier, ranked: RankedProduct[], catalog: CatalogProduct[]): string[] {
  const cautions: string[] = []
  if (tier === "CAUTION") {
    cautions.push("Mild screening signs detected — monitor your skin and see a doctor if symptoms worsen.")
  }
  const byId = new Map(catalog.map((p) => [p.id, p]))
  const hasPeel = ranked.some((r) => byId.get(r.id)?.category === "chemical_peel")
  if (hasPeel) {
    cautions.push("Chemical peel products: use sparingly per the product's instructions, not as a daily step.")
  }
  return cautions
}
