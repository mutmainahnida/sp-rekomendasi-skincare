import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { Trash2, ArrowRight, History as HistoryIcon } from "lucide-react"
import { Button } from "../components/ui/button.tsx"
import { Card } from "../components/ui/card.tsx"
import { Badge } from "../components/ui/badge.tsx"
import { EmptyState } from "../components/features/empty-state.tsx"
import { getHistory, deleteHistory } from "../libs/history-store.ts"
import { setScreeningResult } from "../libs/screening-store.ts"
import { SKIN_TYPE_INFO } from "../libs/questions.ts"

export function HistoryPage() {
  const [history, setHistory] = useState(() => getHistory())

  function handleDelete(id: string) {
    deleteHistory(id)
    setHistory(getHistory())
  }

  function handleView(item: (typeof history)[number]) {
    setScreeningResult(item.result)
    window.location.assign("/screening/result")
  }

  if (history.length === 0) {
    return (
      <div className="max-w-xl mx-auto">
        <h1 className="text-2xl font-bold text-gray-900 mb-6">Riwayat Konsultasi</h1>
        <EmptyState
          icon={<HistoryIcon className="w-16 h-16" />}
          title="Belum Ada Riwayat"
          description="Riwayat screening akan muncul di sini setelah kamu melakukan konsultasi."
          action={{ label: "Mulai Screening", onClick: () => window.location.assign("/screening") }}
        />
      </div>
    )
  }

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Riwayat Konsultasi</h1>
        <Badge variant="gray">{history.length} konsultasi</Badge>
      </div>

      <div className="space-y-3">
        {history.map((item) => {
          const info = SKIN_TYPE_INFO[item.skinType]
          const date = new Date(item.date).toLocaleDateString("id-ID", {
            day: "numeric",
            month: "long",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          })
          const productCount = item.result.ranked?.length ?? 0

          return (
            <Card key={item.id} className="hover:shadow-md transition-shadow">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3 flex-1 min-w-0">
                  <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center shrink-0">
                    <span className="text-lg">🌿</span>
                  </div>
                  <div className="min-w-0">
                    <div className="flex items-center gap-2 flex-wrap">
                      <p className="font-semibold text-gray-900 text-sm">
                        {info?.label ?? item.skinType}
                      </p>
                      <Badge variant="green">Selesai</Badge>
                    </div>
                    <p className="text-xs text-gray-400 mt-0.5">{date}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      {productCount} produk direkomendasikan
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Button
                    variant="secondary"
                    size="sm"
                    onClick={() => handleView(item)}
                  >
                    Lihat <ArrowRight className="w-3 h-3" />
                  </Button>
                  <button
                    onClick={() => handleDelete(item.id)}
                    className="p-2 rounded-xl text-gray-400 hover:bg-red-50 hover:text-red-500 transition-colors"
                    aria-label="Hapus"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </Card>
          )
        })}
      </div>
    </div>
  )
}
