import { Link, useNavigate } from "@tanstack/react-router"
import { AlertTriangle, ArrowRight, CheckCircle2, Lightbulb } from "lucide-react"
import { useEffect } from "react"
import { Button } from "../components/ui/button.tsx"
import { Card } from "../components/ui/card.tsx"
import { getScreeningState } from "../libs/screening-store.ts"
import { SKIN_TYPE_INFO } from "../libs/questions.ts"

export function ResultPage() {
  const navigate = useNavigate()
  const { result } = getScreeningState()

  useEffect(() => {
    if (!result) navigate({ to: "/screening" })
  }, [])

  if (!result) return null

  if (result.stopped) {
    return (
      <div className="max-w-xl mx-auto space-y-5">
        <Card className="bg-red-50 border-red-200">
          <div className="flex gap-3 mb-4">
            <AlertTriangle className="w-6 h-6 text-red-500 shrink-0" />
            <div>
              <h2 className="font-bold text-red-800">Perhatian — Konsultasi Dokter</h2>
              <p className="text-sm text-red-700 mt-1 leading-relaxed">
                Gejala yang Anda laporkan mengindikasikan kondisi kulit yang memerlukan perhatian
                medis. Kami tidak menampilkan rekomendasi produk untuk keamananmu.
              </p>
            </div>
          </div>
          <p className="text-sm text-red-700 font-medium">Tier: {result.screening.tier}</p>
          {result.screening.redFlags.length > 0 && (
            <p className="text-sm text-red-700 mt-1">
              Gejala kritis: {result.screening.redFlags.join(", ")}
            </p>
          )}
        </Card>
        <Link to="/dashboard">
          <Button variant="secondary" className="w-full">Kembali ke Dashboard</Button>
        </Link>
      </div>
    )
  }

  const primary = result.skinType[0]
  const info = primary ? SKIN_TYPE_INFO[primary.type] : undefined
  // confidence is 0-100 percentage
  const topConfidence = primary?.confidence ?? Math.round((primary?.cf ?? 0) * 100)

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Hasil Analisis</h1>
        <p className="text-sm text-gray-500 mt-1">
          Berdasarkan {Object.keys(getScreeningState().answers).length} jawaban kuesioner
        </p>
      </div>

      <Card className="bg-gradient-to-br from-emerald-50 to-teal-50 border-emerald-100">
        <div className="flex items-start justify-between mb-4">
          <div>
            <p className="text-xs font-medium text-emerald-600 uppercase tracking-wide mb-1">
              Tipe Kulitmu
            </p>
            <h2 className="text-2xl font-extrabold text-gray-900">
              {info?.label ?? primary?.type ?? "—"}
            </h2>
          </div>
          <div className="text-right">
            <p className="text-3xl font-black text-emerald-600">{topConfidence}%</p>
            <p className="text-xs text-emerald-500">keyakinan</p>
          </div>
        </div>
        {info?.description && (
          <p className="text-sm text-gray-600 leading-relaxed">{info.description}</p>
        )}
      </Card>

      {result.skinType.length > 1 && (
        <Card>
          <h3 className="font-semibold text-gray-900 mb-3 text-sm">Distribusi Tipe Kulit</h3>
          <div className="space-y-2.5">
            {result.skinType.map((s) => {
              const pct = s.confidence ?? Math.round(s.cf * 100)
              return (
                <div key={s.type}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="font-medium text-gray-700">
                      {SKIN_TYPE_INFO[s.type]?.label ?? s.type}
                    </span>
                    <span className="text-gray-500">{pct}%</span>
                  </div>
                  <div className="h-1.5 w-full rounded-full bg-gray-100 overflow-hidden">
                    <div
                      className="h-full bg-emerald-500 rounded-full transition-all"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              )
            })}
          </div>
        </Card>
      )}

      {info?.tips && (
        <Card>
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-4 h-4 text-emerald-500" />
            <h3 className="font-semibold text-gray-900 text-sm">Tips Perawatan</h3>
          </div>
          <ul className="space-y-2">
            {info.tips.map((tip) => (
              <li key={tip} className="flex items-start gap-2.5 text-sm text-gray-600">
                <CheckCircle2 className="w-4 h-4 text-emerald-400 mt-0.5 shrink-0" />
                {tip}
              </li>
            ))}
          </ul>
        </Card>
      )}

      {(result.cautions?.length ?? 0) > 0 && (
        <Card className="bg-amber-50 border-amber-100">
          <div className="flex items-center gap-2 mb-2">
            <AlertTriangle className="w-4 h-4 text-amber-500" />
            <h3 className="font-semibold text-amber-800 text-sm">Catatan</h3>
          </div>
          <ul className="space-y-1">
            {result.cautions!.map((c, i) => (
              <li key={i} className="text-xs text-amber-700">• {c}</li>
            ))}
          </ul>
        </Card>
      )}

      <div className="grid grid-cols-2 gap-3 pb-4">
        <Link to="/dashboard">
          <Button variant="secondary" className="w-full">Dashboard</Button>
        </Link>
        <Link to="/recommendations">
          <Button className="w-full">
            Rekomendasi <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
