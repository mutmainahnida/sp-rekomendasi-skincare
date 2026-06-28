// Forward Chaining with Certainty Factor — Improvement 2.
// Pure use-case: given CF-weighted answers per characteristic, return every
// skin type whose rule fires (CF >= CONFIRMATION_THRESHOLD), ranked highest
// first. See pustaka/03-improvement-plan.md Improvement 2(b)/(c).

import type { CharCode } from "../../domain/skin-type/characteristics"
import { RULES, type SkinType } from "../../domain/skin-type/rules"

const CONFIRMATION_THRESHOLD = 0.6

export interface SkinTypeMatch {
  type: SkinType
  cf: number
  /** CF expressed as a 0-100 confidence score. */
  confidence: number
}

export function classifySkinType(answers: Partial<Record<CharCode, number>>): SkinTypeMatch[] {
  return RULES.map((rule) => ({
    type: rule.type,
    cf: Math.min(...rule.chars.map((code) => answers[code] ?? 0)),
  }))
    .filter((candidate) => candidate.cf >= CONFIRMATION_THRESHOLD)
    .sort((a, b) => b.cf - a.cf)
    .map((candidate) => ({ ...candidate, confidence: Math.round(candidate.cf * 100) }))
}
