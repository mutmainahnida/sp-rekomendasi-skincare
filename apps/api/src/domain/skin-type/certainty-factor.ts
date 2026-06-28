// Certainty Factor scale for forward-chaining over uncertain user answers.
// See pustaka/03-improvement-plan.md Improvement 2(a) for the source table.

export type UserResponse = "ya" | "mungkin" | "tidak_tahu" | "tidak"

export const CERTAINTY_FACTOR: Readonly<Record<UserResponse, number>> = {
  ya: 1.0,
  mungkin: 0.6,
  tidak_tahu: 0.3,
  tidak: 0.0,
}

export function toCertaintyFactor(response: UserResponse): number {
  return CERTAINTY_FACTOR[response]
}
