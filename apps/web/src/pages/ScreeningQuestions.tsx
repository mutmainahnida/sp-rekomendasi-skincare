import { useState } from "react"
import { useNavigate } from "@tanstack/react-router"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { Button } from "../components/ui/button.tsx"
import { Card } from "../components/ui/card.tsx"
import { Progress } from "../components/ui/progress.tsx"
import {
  QUESTION_PAGES,
  SCALE4_OPTIONS,
  SYMPTOM_LABELS,
  AGE_GROUPS,
} from "../libs/questions.ts"
import { setScreeningInput } from "../libs/screening-store.ts"
import type { TAgeGroup } from "../libs/screening-store.ts"

export function ScreeningQuestionsPage() {
  const navigate = useNavigate()
  const [pageIdx, setPageIdx] = useState(0)
  const [answers, setAnswers] = useState<Record<string, number>>({})
  const [symptoms, setSymptoms] = useState<Set<string>>(new Set())
  const [ageGroup, setAgeGroup] = useState<TAgeGroup>("20an")
  const [showSymptoms, setShowSymptoms] = useState(false)

  const totalPages = QUESTION_PAGES.length + 1 // +1 for age+symptoms page
  const isLastPage = pageIdx === totalPages - 1
  const isAgePage = pageIdx === 0

  function handleAnswer(code: string, value: number) {
    setAnswers((prev) => ({ ...prev, [code]: value }))
  }

  function toggleSymptom(code: string) {
    setSymptoms((prev) => {
      const next = new Set(prev)
      if (next.has(code)) next.delete(code)
      else next.add(code)
      return next
    })
  }

  function handleNext() {
    if (isLastPage) {
      setScreeningInput(answers, Array.from(symptoms), ageGroup)
      navigate({ to: "/screening/analysis" })
    } else {
      setPageIdx((p) => p + 1)
    }
  }

  // Page 0: age group selection
  // Pages 1..N: question pages from QUESTION_PAGES
  // Page N+1: symptoms (isLastPage)
  const questionPageIdx = pageIdx - 1

  const currentPage =
    !isAgePage && !isLastPage ? QUESTION_PAGES[questionPageIdx] : null

  const progressValue = pageIdx
  const progressMax = totalPages - 1

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div>
        <Progress
          value={progressValue}
          max={progressMax}
          label={`Halaman ${pageIdx + 1} dari ${totalPages}`}
        />
      </div>

      {/* AGE PAGE */}
      {isAgePage && (
        <Card>
          <h2 className="font-bold text-gray-900 text-lg mb-1">Kelompok Usia</h2>
          <p className="text-sm text-gray-500 mb-5">
            Pilih kelompok usia yang sesuai untuk penyesuaian rekomendasi produk.
          </p>
          <div className="space-y-2.5">
            {AGE_GROUPS.map((ag) => (
              <label
                key={ag.value}
                className={`flex items-center gap-3 p-3.5 rounded-xl border-2 cursor-pointer transition-all ${
                  ageGroup === ag.value
                    ? "border-emerald-500 bg-emerald-50"
                    : "border-gray-100 hover:border-gray-200"
                }`}
              >
                <div
                  className={`w-4 h-4 rounded-full border-2 flex items-center justify-center ${
                    ageGroup === ag.value ? "border-emerald-500" : "border-gray-300"
                  }`}
                >
                  {ageGroup === ag.value && (
                    <div className="w-2 h-2 rounded-full bg-emerald-500" />
                  )}
                </div>
                <input
                  type="radio"
                  className="sr-only"
                  value={ag.value}
                  checked={ageGroup === ag.value}
                  onChange={() => setAgeGroup(ag.value as TAgeGroup)}
                />
                <span className="text-sm font-medium text-gray-700">{ag.label}</span>
              </label>
            ))}
          </div>
        </Card>
      )}

      {/* QUESTION PAGES */}
      {currentPage && (
        <Card>
          <h2 className="font-bold text-gray-900 text-lg mb-1">{currentPage.title}</h2>
          <p className="text-sm text-gray-500 mb-5">
            Pilih seberapa sering kondisi berikut Anda alami.
          </p>
          <div className="space-y-6">
            {currentPage.questions.map((q) => (
              <div key={q.code}>
                <p className="text-sm font-medium text-gray-800 mb-2.5">{q.label}</p>
                <div className="grid grid-cols-2 gap-2">
                  {SCALE4_OPTIONS.map((opt) => (
                    <label
                      key={opt.value}
                      className={`flex items-center gap-2.5 p-2.5 rounded-xl border-2 cursor-pointer transition-all ${
                        answers[q.code] === opt.value
                          ? "border-emerald-500 bg-emerald-50"
                          : "border-gray-100 hover:border-gray-200"
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center shrink-0 ${
                          answers[q.code] === opt.value
                            ? "border-emerald-500"
                            : "border-gray-300"
                        }`}
                      >
                        {answers[q.code] === opt.value && (
                          <div className="w-2 h-2 rounded-full bg-emerald-500" />
                        )}
                      </div>
                      <input
                        type="radio"
                        className="sr-only"
                        name={q.code}
                        value={opt.value}
                        checked={answers[q.code] === opt.value}
                        onChange={() => handleAnswer(q.code, opt.value)}
                      />
                      <span className="text-xs font-medium text-gray-700">{opt.label}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {/* SYMPTOMS PAGE (last) */}
      {isLastPage && (
        <Card>
          <h2 className="font-bold text-gray-900 text-lg mb-1">Gejala Kulit (Opsional)</h2>
          <p className="text-sm text-gray-500 mb-4">
            Centang gejala yang sedang Anda alami. Lewati jika tidak ada.
          </p>
          <button
            type="button"
            className="text-sm text-emerald-600 font-medium mb-4"
            onClick={() => setShowSymptoms((v) => !v)}
          >
            {showSymptoms ? "▲ Sembunyikan daftar gejala" : "▼ Tampilkan daftar gejala"}
          </button>
          {showSymptoms && (
            <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
              {Object.entries(SYMPTOM_LABELS).map(([code, label]) => (
                <label
                  key={code}
                  className={`flex items-center gap-3 p-2.5 rounded-xl border cursor-pointer transition-all ${
                    symptoms.has(code)
                      ? "border-emerald-400 bg-emerald-50"
                      : "border-gray-100 hover:border-gray-200"
                  }`}
                >
                  <input
                    type="checkbox"
                    className="accent-emerald-500"
                    checked={symptoms.has(code)}
                    onChange={() => toggleSymptom(code)}
                  />
                  <span className="text-xs text-gray-700">{label}</span>
                </label>
              ))}
            </div>
          )}
          {symptoms.size > 0 && (
            <p className="text-xs text-emerald-600 mt-3 font-medium">
              {symptoms.size} gejala dipilih
            </p>
          )}
        </Card>
      )}

      {/* Navigation */}
      <div className="flex gap-3">
        {pageIdx > 0 && (
          <Button
            variant="secondary"
            onClick={() => setPageIdx((p) => p - 1)}
            className="flex-1"
          >
            <ChevronLeft className="w-4 h-4" />
            Sebelumnya
          </Button>
        )}
        <Button onClick={handleNext} className="flex-1">
          {isLastPage ? "Analisis Sekarang" : "Selanjutnya"}
          <ChevronRight className="w-4 h-4" />
        </Button>
      </div>
    </div>
  )
}
