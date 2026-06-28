// Product entity + age-group tagging table — Improvement 3a.
// See pustaka/03-improvement-plan.md Improvement 3a's age->filter table.
// Age is a categorical FILTER here, never a ranking criterion — that is the
// J4 bug this improvement fixes (J4 scored Age as "Cost", which is wrong
// since skincare needs are age-specific, not "lower is better").

export type AgeGroup = "remaja" | "20an" | "30an" | "40an" | "50plus"

export interface Product {
  id: string
  name: string
  tags: string[]
  /** SAW criteria values (e.g. rating, price), keyed by criterion key. */
  criteria: Record<string, number>
}

// Allowed product tags per age group. A product matches an age group if it
// carries at least one of that group's tags — e.g. anti-aging products never
// carry a remaja-allowed tag, so remaja users never see them.
export const AGE_GROUP_TAGS: Readonly<Record<AgeGroup, readonly string[]>> = {
  remaja: ["acne-treatment", "oil-control", "mild-cleanser"],
  "20an": ["prevention", "spf", "hydration", "mild-actives"],
  "30an": ["anti-aging", "retinol", "peptides"],
  "40an": ["intensive-anti-aging", "firming"],
  "50plus": ["repair", "gentle-actives", "rich-moisturizer", "spf50"],
}
