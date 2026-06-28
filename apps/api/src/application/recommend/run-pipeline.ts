// Pipeline orchestrator — Improvement 6d. Wires Stage 1 (classifySkinType)
// -> Stage 2 (screenDisease) -> Stage 3 (filterByAge + rankProducts), exactly
// per the diagram in pustaka/03-improvement-plan.md Improvement 6d. WARNING
// or any red flag short-circuits before Stage 3 ever runs.
//
// The Naive Bayes recommendation classifier (Improvement 5) is intentionally
// not wired in here: the diagram's Stage 3 only names the age filter and
// rankProducts, and that classifier's PriceTier/VariantTier/QuantityTier
// vocabulary has no defined mapping from CatalogProduct's numeric
// criteria — wiring it in would mean inventing that mapping, not following
// the plan.

import type { CharCode } from "../../domain/skin-type/characteristics"
import type { CatalogProduct } from "../../domain/product/generate-catalog"
import type { AgeGroup } from "../../domain/product/product"
import { filterByAge } from "../product/filter-by-age"
import { rankProducts, type Criterion, type RankedProduct } from "../product/rank-products"
import type { ScreeningOutcome } from "../screening/screen-disease"
import { screenDisease } from "../screening/screen-disease"
import type { SkinTypeMatch } from "../skin-type/classify-skin-type"
import { classifySkinType } from "../skin-type/classify-skin-type"
import type { SymptomCode } from "../../domain/screening/disease"
import { buildCautions, buildRoutine, type Routine } from "./build-routine"

const TOP_N = 5

export interface PipelineInput {
  answers: Partial<Record<CharCode, number>>
  symptoms: SymptomCode[]
  ageGroup: AgeGroup
  catalog: CatalogProduct[]
  criteria: Criterion[]
}

export interface PipelineStopped {
  stopped: true
  skinType: SkinTypeMatch[]
  screening: ScreeningOutcome
}

export interface PipelineCompleted {
  stopped: false
  skinType: SkinTypeMatch[]
  screening: ScreeningOutcome
  ranked: RankedProduct[]
  routine: Routine
  cautions: string[]
}

export type PipelineResult = PipelineStopped | PipelineCompleted

export function runPipeline(input: PipelineInput): PipelineResult {
  const skinType = classifySkinType(input.answers)
  const screening = screenDisease(input.symptoms)

  if (screening.tier === "WARNING" || screening.redFlags.length > 0) {
    return { stopped: true, skinType, screening }
  }

  const eligible = filterByAge(input.catalog, input.ageGroup)
  const ranked = rankProducts(eligible, input.criteria).slice(0, TOP_N)
  const routine = buildRoutine(ranked, input.catalog)
  const cautions = buildCautions(screening.tier, ranked, input.catalog)

  return { stopped: false, skinType, screening, ranked, routine, cautions }
}
