// Idempotent KB seed — Improvement 6b. Mirrors the typed exports from
// Improvements 1, 4, and 6's catalog generator into MySQL so the KB is
// browsable in phpMyAdmin. The engines themselves never read from MySQL —
// they stay pure functions over their typed in-memory exports (Improvement
// 2's classify-skin-type.ts, etc.) so unit tests don't need a live DB.

import { CHARACTERISTICS } from "../../domain/skin-type/characteristics"
import { RULES } from "../../domain/skin-type/rules"
import { DISEASES, RED_FLAG_SYMPTOMS, TOTAL_SYMPTOMS, type SymptomCode } from "../../domain/screening/disease"
import { generateCatalogProducts } from "../../domain/product/generate-catalog"
import { env } from "../config/env"
import { createDb } from "./client"
import { characteristics, diseases, products, skinTypeRules, symptoms } from "./schema"

function allSymptomCodes(): SymptomCode[] {
  return Array.from({ length: TOTAL_SYMPTOMS }, (_, i) => `G${i + 1}` as SymptomCode)
}

async function seed() {
  const db = await createDb(env.DATABASE_URL)

  await db.delete(characteristics)
  await db.insert(characteristics).values(
    CHARACTERISTICS.map((c) => ({ code: c.code, label: c.label, source: c.source })),
  )

  await db.delete(skinTypeRules)
  await db.insert(skinTypeRules).values(RULES.map((r) => ({ type: r.type, chars: r.chars })))

  await db.delete(symptoms)
  await db.insert(symptoms).values(
    allSymptomCodes().map((code) => ({ code, isRedFlag: RED_FLAG_SYMPTOMS.includes(code) })),
  )

  await db.delete(diseases)
  await db.insert(diseases).values(DISEASES.map((d) => ({ code: d.code, name: d.name, symptoms: d.symptoms })))

  const catalog = generateCatalogProducts(120)
  await db.delete(products)
  await db.insert(products).values(
    catalog.map((p) => ({ id: p.id, name: p.name, category: p.category, tags: p.tags, criteria: p.criteria })),
  )

  console.log(
    `Seeded ${CHARACTERISTICS.length} characteristics, ${RULES.length} rules, ${TOTAL_SYMPTOMS} symptoms, ${DISEASES.length} diseases, ${catalog.length} products.`,
  )
  process.exit(0)
}

seed().catch((err) => {
  console.error(err)
  process.exit(1)
})
