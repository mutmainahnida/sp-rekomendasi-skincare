import type { CharCode } from "./characteristics"

export type SkinType = "Normal" | "Kering" | "Berminyak" | "Campuran" | "Sensitif"

export interface SkinTypeRule {
  type: SkinType
  /** Characteristic codes that must all be present (binary AND, J1+J2 style). */
  chars: CharCode[]
}

// Unified IF-THEN rules, cross-validated against J1's decision tree and
// J2's IF-THEN rules (see pustaka/02-combined-summary.md section [1].D).
// Together the 5 rules' chars cover all 27 unified characteristics.
export const RULES: readonly SkinTypeRule[] = [
  { type: "Normal", chars: ["C14", "C15", "C16", "C23", "C25"] },
  { type: "Kering", chars: ["C01", "C02", "C03", "C04", "C06", "C24"] },
  { type: "Berminyak", chars: ["C05", "C07", "C08", "C11", "C26"] },
  { type: "Campuran", chars: ["C09", "C10", "C12", "C13"] },
  { type: "Sensitif", chars: ["C17", "C18", "C19", "C20", "C21", "C22", "C27"] },
]
