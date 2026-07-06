import { Link } from "@tanstack/react-router"
import { Sparkles, Package, History, ArrowRight, Clock, Leaf } from "lucide-react"
import { Button } from "../components/ui/button.tsx"
import { Card } from "../components/ui/card.tsx"
import { Badge } from "../components/ui/badge.tsx"
import { getUser } from "../libs/auth.ts"
import { getHistory } from "../libs/history-store.ts"
import { getScreeningState } from "../libs/screening-store.ts"
import { SKIN_TYPE_INFO } from "../libs/questions.ts"

export function DashboardPage() {
  const user = getUser()
  const history = getHistory()
  const lastResult = getScreeningState().result
  const latestHistory = history[0]

  const skinTypeLabel =
    latestHistory?.skinType
      ? (SKIN_TYPE_INFO[latestHistory.skinType]?.label ?? latestHistory.skinType)
      : null

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Greeting */}
      <Card className="bg-gradient-to-br from-emerald-500 to-teal-600 text-white border-0">
        <div className="flex items-start justify-between">
          <div>
            <p className="text-emerald-100 text-sm font-medium">Selamat datang kembali 👋</p>
            <h1 className="text-2xl font-bold mt-1">{user?.name ?? "Pengguna"}</h1>
            <p className="text-emerald-100 text-sm mt-1">
              {latestHistory
                ? `Screening terakhir: ${new Date(latestHistory.date).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" })}`
                : "Belum ada screening. Mulai sekarang!"}
            </p>
          </div>
          <div className="w-12 h-12 bg-white/20 rounded-2xl flex items-center justify-center">
            <Leaf className="w-6 h-6 text-white" />
          </div>
        </div>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-3 gap-4">
        {[
          { label: "Total Screening", value: history.length.toString(), icon: "📊" },
          {
            label: "Tipe Kulit",
            value: skinTypeLabel ?? "—",
            icon: "✨",
          },
          {
            label: "Produk Tersimpan",
            value: lastResult?.ranked ? lastResult.ranked.length.toString() : "—",
            icon: "💊",
          },
        ].map((s) => (
          <Card key={s.label} padding="sm" className="text-center">
            <div className="text-2xl mb-1">{s.icon}</div>
            <p className="font-bold text-gray-900 text-lg">{s.value}</p>
            <p className="text-xs text-gray-500">{s.label}</p>
          </Card>
        ))}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="font-semibold text-gray-900 mb-3">Aksi Cepat</h2>
        <div className="grid sm:grid-cols-3 gap-3">
          <Link to="/screening" className="block">
            <div className="bg-emerald-50 border border-emerald-100 rounded-2xl p-4 hover:bg-emerald-100 transition-colors cursor-pointer group">
              <Sparkles className="w-6 h-6 text-emerald-600 mb-2" />
              <p className="font-semibold text-emerald-800 text-sm">Mulai Screening</p>
              <p className="text-xs text-emerald-600 mt-0.5">Analisis tipe kulit baru</p>
            </div>
          </Link>
          <Link to="/recommendations" className="block">
            <div className="bg-blue-50 border border-blue-100 rounded-2xl p-4 hover:bg-blue-100 transition-colors cursor-pointer">
              <Package className="w-6 h-6 text-blue-600 mb-2" />
              <p className="font-semibold text-blue-800 text-sm">Rekomendasi</p>
              <p className="text-xs text-blue-600 mt-0.5">Lihat produk yang cocok</p>
            </div>
          </Link>
          <Link to="/history" className="block">
            <div className="bg-purple-50 border border-purple-100 rounded-2xl p-4 hover:bg-purple-100 transition-colors cursor-pointer">
              <History className="w-6 h-6 text-purple-600 mb-2" />
              <p className="font-semibold text-purple-800 text-sm">Riwayat</p>
              <p className="text-xs text-purple-600 mt-0.5">Lihat screening sebelumnya</p>
            </div>
          </Link>
        </div>
      </div>

      {/* Recent consultation */}
      {latestHistory && (
        <div>
          <h2 className="font-semibold text-gray-900 mb-3">Konsultasi Terakhir</h2>
          <Card>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-emerald-100 rounded-xl flex items-center justify-center">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <p className="font-semibold text-gray-900 text-sm">
                      {SKIN_TYPE_INFO[latestHistory.skinType]?.label ?? latestHistory.skinType}
                    </p>
                    <Badge variant="green">Selesai</Badge>
                  </div>
                  <div className="flex items-center gap-1 mt-0.5">
                    <Clock className="w-3 h-3 text-gray-400" />
                    <p className="text-xs text-gray-500">
                      {new Date(latestHistory.date).toLocaleDateString("id-ID", {
                        day: "numeric",
                        month: "long",
                        year: "numeric",
                      })}
                    </p>
                  </div>
                </div>
              </div>
              <Link to="/recommendations">
                <Button variant="secondary" size="sm">
                  Lihat <ArrowRight className="w-3.5 h-3.5" />
                </Button>
              </Link>
            </div>
          </Card>
        </div>
      )}

      {/* No history CTA */}
      {history.length === 0 && (
        <Card className="text-center py-8">
          <div className="text-4xl mb-3">🌿</div>
          <h3 className="font-semibold text-gray-900 mb-1">Belum Ada Riwayat</h3>
          <p className="text-sm text-gray-500 mb-4">
            Mulai screening pertamamu untuk mendapatkan rekomendasi skincare yang dipersonalisasi.
          </p>
          <Link to="/screening">
            <Button>
              Mulai Screening Pertama
              <ArrowRight className="w-4 h-4" />
            </Button>
          </Link>
        </Card>
      )}
    </div>
  )
}
