import type { TPipelineResult } from "./screening-store.ts"

export type THistoryItem = {
  id: string
  date: string
  skinType: string
  result: TPipelineResult
}

const KEY = "skincare-history"

export function getHistory(): THistoryItem[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) ?? "[]") as THistoryItem[]
  } catch {
    return []
  }
}

export function addHistory(result: TPipelineResult): THistoryItem {
  const item: THistoryItem = {
    id: Date.now().toString(),
    date: new Date().toISOString(),
    skinType: result.skinType[0]?.type ?? "unknown",
    result: result as THistoryItem["result"],
  }
  const history = getHistory()
  localStorage.setItem(KEY, JSON.stringify([item, ...history].slice(0, 10)))
  return item
}

export function deleteHistory(id: string) {
  const history = getHistory().filter((h) => h.id !== id)
  localStorage.setItem(KEY, JSON.stringify(history))
}
