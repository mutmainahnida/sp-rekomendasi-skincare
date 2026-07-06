import { useEffect } from "react"
import { useNavigate } from "@tanstack/react-router"
import { useMutation } from "@tanstack/react-query"
import { motion } from "framer-motion"
import { client } from "../libs/orpc/client.ts"
import { getScreeningState, setScreeningResult } from "../libs/screening-store.ts"
import { addHistory } from "../libs/history-store.ts"
import type { TPipelineResult } from "../libs/screening-store.ts"

const STEPS = [
  "Menganalisis jawaban kuesioner...",
  "Menentukan tipe kulit...",
  "Memeriksa kondisi kesehatan kulit...",
  "Mencari produk yang cocok...",
  "Menyusun rekomendasi personal...",
]

export function AnalysisPage() {
  const navigate = useNavigate()

  const mutation = useMutation({
    mutationFn: async () => {
      const { answers, symptoms, ageGroup } = getScreeningState()
      const result = await (client.recommend({
        answers,
        symptoms: symptoms as never,
        ageGroup: ageGroup as never,
      }) as unknown as Promise<TPipelineResult>)
      return result
    },
    onSuccess: (data) => {
      setScreeningResult(data)
      addHistory(data)
      navigate({ to: "/screening/result" })
    },
    onError: () => {
      navigate({ to: "/screening" })
    },
  })

  useEffect(() => {
    const { answers } = getScreeningState()
    if (Object.keys(answers).length === 0) {
      navigate({ to: "/screening" })
      return
    }
    mutation.mutate()
  }, [])

  return (
    <div className="min-h-[70vh] flex flex-col items-center justify-center text-center px-4">
      <div className="relative w-24 h-24 mb-8">
        <svg className="animate-spin w-24 h-24 text-emerald-500" viewBox="0 0 96 96" fill="none">
          <circle cx="48" cy="48" r="40" stroke="currentColor" strokeWidth="8" strokeOpacity="0.15" />
          <path
            d="M48 8a40 40 0 0140 40"
            stroke="currentColor"
            strokeWidth="8"
            strokeLinecap="round"
          />
        </svg>
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-3xl">🌿</span>
        </div>
      </div>

      <h2 className="text-xl font-bold text-gray-900 mb-2">Menganalisis Kulitmu</h2>
      <p className="text-sm text-gray-500 max-w-xs mb-8">
        Sistem pakar kami sedang bekerja untuk memberikan rekomendasi terbaik.
      </p>

      <div className="space-y-3 w-full max-w-xs text-left">
        {STEPS.map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.6, duration: 0.4 }}
            className="flex items-center gap-3"
          >
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
              transition={{ delay: i * 0.6 + 0.2 }}
              className="w-5 h-5 rounded-full bg-emerald-100 flex items-center justify-center shrink-0"
            >
              <div className="w-2 h-2 rounded-full bg-emerald-500" />
            </motion.div>
            <span className="text-sm text-gray-600">{step}</span>
          </motion.div>
        ))}
      </div>

      {mutation.isError && (
        <div className="mt-8 text-center">
          <p className="text-sm text-red-500 mb-3">Terjadi kesalahan. Pastikan server berjalan.</p>
          <button
            onClick={() => mutation.mutate()}
            className="text-sm text-emerald-600 font-medium underline"
          >
            Coba lagi
          </button>
        </div>
      )}
    </div>
  )
}
