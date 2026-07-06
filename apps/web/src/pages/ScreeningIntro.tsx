import { Link } from "@tanstack/react-router"
import { Clock, HelpCircle, Shield, ArrowRight, CheckCircle2 } from "lucide-react"
import { Button } from "../components/ui/button.tsx"
import { Card } from "../components/ui/card.tsx"
import { QUESTION_PAGES } from "../libs/questions.ts"

const totalQuestions = QUESTION_PAGES.reduce((n, p) => n + p.questions.length, 0)

export function ScreeningIntroPage() {
  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Screening Kulit</h1>
        <p className="text-gray-500 text-sm mt-1">
          Jawab beberapa pertanyaan untuk mengetahui tipe kulit dan mendapatkan rekomendasi produk.
        </p>
      </div>

      {/* Info cards */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { icon: Clock, label: "Durasi", value: "3–5 menit" },
          { icon: HelpCircle, label: "Pertanyaan", value: `${totalQuestions} soal` },
          { icon: Shield, label: "Privasi", value: "100% aman" },
        ].map(({ icon: Icon, label, value }) => (
          <Card key={label} padding="sm" className="text-center">
            <Icon className="w-5 h-5 text-emerald-500 mx-auto mb-1.5" />
            <p className="font-bold text-gray-900 text-sm">{value}</p>
            <p className="text-xs text-gray-400">{label}</p>
          </Card>
        ))}
      </div>

      <Card>
        <h2 className="font-semibold text-gray-900 mb-3">Apa yang akan dianalisis?</h2>
        <ul className="space-y-2.5">
          {[
            "Tingkat kelembaban dan produksi minyak kulit",
            "Sensitivitas dan reaktivitas kulit",
            "Kondisi pori-pori dan tekstur kulit",
            "Gejala penyakit kulit (opsional)",
            "Kelompok usia untuk penyesuaian produk",
          ].map((item) => (
            <li key={item} className="flex items-start gap-2.5 text-sm text-gray-600">
              <CheckCircle2 className="w-4 h-4 text-emerald-500 mt-0.5 shrink-0" />
              {item}
            </li>
          ))}
        </ul>
      </Card>

      <Card className="bg-amber-50 border-amber-100">
        <div className="flex gap-3">
          <Shield className="w-5 h-5 text-amber-500 shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-semibold text-amber-800">Catatan Privasi</p>
            <p className="text-xs text-amber-700 mt-0.5 leading-relaxed">
              Jawaban kamu hanya digunakan untuk analisis tipe kulit dan tidak disimpan di server.
              Semua data diproses secara lokal di perangkatmu.
            </p>
          </div>
        </div>
      </Card>

      <div className="flex gap-3">
        <Link to="/dashboard" className="flex-1">
          <Button variant="secondary" className="w-full">Nanti Saja</Button>
        </Link>
        <Link to="/screening/questions" className="flex-2">
          <Button className="w-full px-8">
            Mulai Screening
            <ArrowRight className="w-4 h-4" />
          </Button>
        </Link>
      </div>
    </div>
  )
}
