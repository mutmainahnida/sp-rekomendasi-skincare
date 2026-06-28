// CLI entry for printing k-fold accuracy — Improvement 5b. Plain npm script
// for now: moon/pnpm (Improvement 6) isn't scaffolded yet, so `npm run eval`
// stands in for the plan's `moon run api:eval` until that exists.

import { generateSyntheticTrainingData } from "../../domain/recommend/recommendation"
import { kFoldCrossValidate } from "./cross-validate"

const data = generateSyntheticTrainingData(200)
const { foldAccuracies, meanAccuracy } = kFoldCrossValidate(data, 5)

console.log(`Synthetic training records: ${data.length}`)
foldAccuracies.forEach((accuracy, i) => console.log(`Fold ${i + 1}: ${(accuracy * 100).toFixed(1)}%`))
console.log(`Mean accuracy (k=5): ${(meanAccuracy * 100).toFixed(1)}%`)
