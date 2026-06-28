// k-fold cross-validation for the recommendation classifier — Improvement
// 5b. See pustaka/03-improvement-plan.md Improvement 5b.

import { createSeededRandom, type TrainingRecord } from "../../domain/recommend/recommendation"
import { predictRecommendation, trainNaiveBayes } from "./classify-recommendation"

function shuffle<T>(items: readonly T[], rng: () => number): T[] {
  const result = [...items]
  for (let i = result.length - 1; i > 0; i--) {
    const j = Math.floor(rng() * (i + 1))
    ;[result[i], result[j]] = [result[j]!, result[i]!]
  }
  return result
}

export interface CrossValidationResult {
  foldAccuracies: number[]
  meanAccuracy: number
}

export function kFoldCrossValidate(records: TrainingRecord[], k = 5, seed = 1): CrossValidationResult {
  const shuffled = shuffle(records, createSeededRandom(seed))
  const foldSize = Math.ceil(shuffled.length / k)
  const foldAccuracies: number[] = []

  for (let fold = 0; fold < k; fold++) {
    const start = fold * foldSize
    const testSet = shuffled.slice(start, start + foldSize)
    if (testSet.length === 0) continue

    const trainSet = [...shuffled.slice(0, start), ...shuffled.slice(start + foldSize)]
    const model = trainNaiveBayes(trainSet)
    const correct = testSet.filter((record) => predictRecommendation(model, record)[0]?.label === record.label).length
    foldAccuracies.push(correct / testSet.length)
  }

  const meanAccuracy = foldAccuracies.reduce((sum, accuracy) => sum + accuracy, 0) / foldAccuracies.length
  return { foldAccuracies, meanAccuracy }
}
