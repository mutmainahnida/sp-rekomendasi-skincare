import { describe, expect, it } from "vitest"
import type { CharCode } from "../../domain/skin-type/characteristics"
import { RULES, type SkinType } from "../../domain/skin-type/rules"
import { classifySkinType } from "./classify-skin-type"

function answersForType(type: SkinType, cf: number): Partial<Record<CharCode, number>> {
  const rule = RULES.find((r) => r.type === type)
  if (!rule) throw new Error(`no rule for ${type}`)
  return Object.fromEntries(rule.chars.map((code) => [code, cf]))
}

describe("classifySkinType", () => {
  it("confirms a rule when every characteristic is fully present", () => {
    const result = classifySkinType(answersForType("Normal", 1.0))
    expect(result).toEqual([{ type: "Normal", cf: 1.0, confidence: 100 }])
  })

  it("stays confirmed exactly at the threshold (mungkin = 0.6)", () => {
    const result = classifySkinType(answersForType("Kering", 0.6))
    expect(result).toEqual([{ type: "Kering", cf: 0.6, confidence: 60 }])
  })

  it("rejects a rule when any one characteristic drops below the threshold", () => {
    const answers = answersForType("Kering", 1.0)
    const firstChar = RULES.find((r) => r.type === "Kering")!.chars[0]!
    answers[firstChar] = 0.3
    expect(classifySkinType(answers)).toEqual([])
  })

  it("ranks multiple fired rules by CF descending", () => {
    const answers = {
      ...answersForType("Normal", 1.0),
      ...answersForType("Sensitif", 0.6),
    }
    expect(classifySkinType(answers)).toEqual([
      { type: "Normal", cf: 1.0, confidence: 100 },
      { type: "Sensitif", cf: 0.6, confidence: 60 },
    ])
  })

  it("returns no candidates when nothing was answered", () => {
    expect(classifySkinType({})).toEqual([])
  })
})
