// Naive Bayes disease pre-screening with Laplace smoothing — Improvement 4.
// Replicates J5's m-estimate exactly: per disease, n=1 (one rule-record),
// m=26 (total symptoms), p=1/9 (prior, reused as the Laplace smoothing
// constant — same idiosyncratic choice the paper makes). Only the queried
// symptoms are multiplied in (J5 only ever multiplies the symptoms the
// patient actually reports, never the full 26-symptom vector). See
// pustaka/03-improvement-plan.md Improvement 4 and the worked example in
// pustaka/01-journals.md Journal 5.

import { DISEASES, RED_FLAG_SYMPTOMS, TOTAL_SYMPTOMS, type DiseaseRule, type SymptomCode } from "../../domain/screening/disease"

const PRIOR = 1 / DISEASES.length // P(disease) = 1/9, also J5's smoothing p
const RULE_RECORD_SIZE = 1 // J5's n = 1 (the rule itself is the one record)

function symptomLikelihood(present: boolean): number {
  const nc = present ? 1 : 0
  return (nc + TOTAL_SYMPTOMS * PRIOR) / (RULE_RECORD_SIZE + TOTAL_SYMPTOMS)
}

export interface DiseaseMatch {
  disease: DiseaseRule
  probability: number
}

export function classifyDisease(symptoms: SymptomCode[]): DiseaseMatch[] {
  return DISEASES.map((disease) => {
    const likelihood = symptoms.reduce(
      (product, symptom) => product * symptomLikelihood(disease.symptoms.includes(symptom)),
      1,
    )
    return { disease, probability: PRIOR * likelihood }
  }).sort((a, b) => b.probability - a.probability)
}

export type ScreeningTier = "WARNING" | "CAUTION" | "CLEAR"

export interface ScreeningOutcome {
  tier: ScreeningTier
  ranked: DiseaseMatch[]
  redFlags: SymptomCode[]
}

const WARNING_THRESHOLD = 0.001
const CAUTION_THRESHOLD = 0.0001

function tierFor(topProbability: number): ScreeningTier {
  if (topProbability > WARNING_THRESHOLD) return "WARNING"
  if (topProbability >= CAUTION_THRESHOLD) return "CAUTION"
  return "CLEAR"
}

export function screenDisease(symptoms: SymptomCode[]): ScreeningOutcome {
  const redFlags = symptoms.filter((s) => RED_FLAG_SYMPTOMS.includes(s))
  const ranked = classifyDisease(symptoms)
  const tier = redFlags.length > 0 ? "WARNING" : tierFor(ranked[0]?.probability ?? 0)
  return { tier, ranked, redFlags }
}
