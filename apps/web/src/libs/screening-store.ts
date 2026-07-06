export type TAgeGroup = "remaja" | "20an" | "30an" | "40an" | "50plus"

export type TEnrichedProduct = {
  id: string
  name: string
  score: number
  category: string
  price: number
  rating: number
  tags: string[]
}

export type TPipelineResult = {
  stopped: boolean
  screening: { tier: string; redFlags: string[] }
  skinType: Array<{ type: string; cf: number; confidence: number }>
  ranked?: TEnrichedProduct[]
  routine?: { am: string[]; pm: string[] }
  cautions?: string[]
}

type TScreeningState = {
  answers: Record<string, number>
  symptoms: string[]
  ageGroup: TAgeGroup
  result: TPipelineResult | null
}

let state: TScreeningState = {
  answers: {},
  symptoms: [],
  ageGroup: "20an",
  result: null,
}

export function getScreeningState() {
  return state
}

export function setScreeningInput(
  answers: Record<string, number>,
  symptoms: string[],
  ageGroup: TAgeGroup,
) {
  state = { ...state, answers, symptoms, ageGroup }
}

export function setScreeningResult(result: TPipelineResult) {
  state = { ...state, result }
}

export function clearScreening() {
  state = { answers: {}, symptoms: [], ageGroup: "20an", result: null }
}
