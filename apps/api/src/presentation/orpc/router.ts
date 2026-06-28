// Typed router the web app calls — Improvement 6a. Single procedure: run
// the full 3-stage pipeline (Improvement 6d) over one questionnaire submit.

import { os } from "@orpc/server"
import { z } from "zod"
import { generateCatalogProducts } from "../../domain/product/generate-catalog"
import { runPipeline } from "../../application/recommend/run-pipeline"
import type { Criterion } from "../../application/product/rank-products"

const DEFAULT_CRITERIA: Criterion[] = [
  { key: "rating", weight: 0.6, type: "benefit" },
  { key: "price", weight: 0.4, type: "cost" },
]

// Generated once per process — the catalog is synthetic (see generate-catalog.ts),
// not user data, so there's nothing to persist per-request.
const CATALOG = generateCatalogProducts()

const recommendInput = z.object({
  answers: z.record(z.string(), z.number().min(0).max(1)),
  symptoms: z.array(z.string()) as unknown as z.ZodType<import("../../domain/screening/disease").SymptomCode[]>,
  ageGroup: z.enum(["remaja", "20an", "30an", "40an", "50plus"]),
})

export const recommend = os.input(recommendInput).handler(({ input }) =>
  runPipeline({
    answers: input.answers,
    symptoms: input.symptoms,
    ageGroup: input.ageGroup,
    catalog: CATALOG,
    criteria: DEFAULT_CRITERIA,
  }),
)

export const router = { recommend }
