// Disease pre-screening KB — Improvement 4. Single source: J5 (9 diseases,
// 26 symptoms, symptom-to-disease rule table). See
// pustaka/01-journals.md Journal 5 and pustaka/03-improvement-plan.md
// Improvement 4.

export type SymptomCode =
  | "G1" | "G2" | "G3" | "G4" | "G5" | "G6" | "G7" | "G8" | "G9" | "G10"
  | "G11" | "G12" | "G13" | "G14" | "G15" | "G16" | "G17" | "G18" | "G19" | "G20"
  | "G21" | "G22" | "G23" | "G24" | "G25" | "G26"

export type DiseaseCode = "P1" | "P2" | "P3" | "P4" | "P5" | "P6" | "P7" | "P8" | "P9"

export interface DiseaseRule {
  code: DiseaseCode
  name: string
  /** Symptom codes from J5's Tabel 3 (Tabel Data Basis Aturan), R1-R9. */
  symptoms: SymptomCode[]
}

export const TOTAL_SYMPTOMS = 26

export const DISEASES: readonly DiseaseRule[] = [
  { code: "P1", name: "Eksim/Dermatitis", symptoms: ["G1", "G9", "G3", "G10", "G5", "G6", "G7"] },
  { code: "P2", name: "Scabies/Kudis", symptoms: ["G1", "G3", "G8", "G5", "G6", "G20"] },
  { code: "P3", name: "Furunkel/Bisul", symptoms: ["G22", "G20", "G16", "G6"] },
  { code: "P4", name: "Pityriasis Versicolor/Panu", symptoms: ["G11", "G12"] },
  { code: "P5", name: "Tinea Corporis/Jamur", symptoms: ["G1", "G2", "G4"] },
  { code: "P6", name: "Melanoma/Kanker Kulit", symptoms: ["G1", "G13", "G14", "G15", "G23", "G24"] },
  { code: "P7", name: "Psoriasis", symptoms: ["G2", "G17", "G18"] },
  { code: "P8", name: "Vitiligo", symptoms: ["G25", "G26"] },
  { code: "P9", name: "Impetigo", symptoms: ["G2", "G19", "G21"] },
]

// Red-flag symptoms (plan's Improvement 4c) override the probability guard:
// any one of these present forces WARNING regardless of P(Disease).
export const RED_FLAG_SYMPTOMS: readonly SymptomCode[] = ["G15", "G23", "G24", "G26"]
