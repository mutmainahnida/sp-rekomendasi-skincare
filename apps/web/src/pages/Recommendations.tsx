import { useState } from "react"
import { Link } from "@tanstack/react-router"
import { Package } from "lucide-react"
import { ProductCard } from "../components/features/product-card.tsx"
import { ProductDetailModal } from "../components/features/product-detail-modal.tsx"
import { EmptyState } from "../components/features/empty-state.tsx"
import { Badge } from "../components/ui/badge.tsx"
import { getScreeningState } from "../libs/screening-store.ts"
import { SKIN_TYPE_INFO } from "../libs/questions.ts"
import type { TEnrichedProduct } from "../libs/screening-store.ts"

const CATEGORY_LABELS: Record<string, string> = {
  pembersih: "Facial Wash",
  tabir_surya: "Sunscreen",
  krim_pagi: "Day Cream",
  krim_malam: "Night Cream",
  chemical_peel: "Chemical Peel",
}

const DISPLAY_CATEGORIES = ["Semua", "Facial Wash", "Sunscreen", "Day Cream", "Night Cream", "Chemical Peel"]

export function RecommendationsPage() {
  const { result } = getScreeningState()
  const [activeCategory, setActiveCategory] = useState("Semua")
  const [selectedProduct, setSelectedProduct] = useState<TEnrichedProduct | null>(null)

  if (!result || result.stopped || !result.ranked) {
    return (
      <div className="max-w-xl mx-auto">
        <EmptyState
          icon={<Package className="w-16 h-16" />}
          title="Belum Ada Rekomendasi"
          description="Lakukan screening terlebih dahulu untuk mendapatkan rekomendasi produk yang dipersonalisasi."
          action={{ label: "Mulai Screening", onClick: () => window.location.assign("/screening") }}
        />
      </div>
    )
  }

  const filtered =
    activeCategory === "Semua"
      ? result.ranked
      : result.ranked.filter((p) => CATEGORY_LABELS[p.category] === activeCategory)

  const primarySkinType = result.skinType[0]
  const skinLabel = primarySkinType
    ? (SKIN_TYPE_INFO[primarySkinType.type]?.label ?? primarySkinType.type)
    : null

  return (
    <div className="max-w-4xl mx-auto space-y-5">
      <div className="flex items-start justify-between">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Rekomendasi Produk</h1>
          {skinLabel && (
            <div className="flex items-center gap-2 mt-1">
              <p className="text-sm text-gray-500">Untuk tipe kulit:</p>
              <Badge variant="green">{skinLabel}</Badge>
            </div>
          )}
        </div>
        <Link to="/screening" className="text-sm text-emerald-600 font-medium hover:underline shrink-0">
          Screening ulang
        </Link>
      </div>

      {/* Routine summary */}
      {result.routine && (result.routine.am.length > 0 || result.routine.pm.length > 0) && (
        <div className="grid sm:grid-cols-2 gap-3">
          {(["am", "pm"] as const).map((time) => {
            const items = result.routine![time]
            if (items.length === 0) return null
            return (
              <div
                key={time}
                className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-4 border border-emerald-100"
              >
                <p className="text-xs font-bold text-emerald-700 uppercase tracking-wide mb-2">
                  {time === "am" ? "🌅 Rutinitas Pagi" : "🌙 Rutinitas Malam"}
                </p>
                <ol className="space-y-1">
                  {items.map((item, i) => (
                    <li key={i} className="text-xs text-gray-700 flex gap-2">
                      <span className="font-bold text-emerald-600 w-4">{i + 1}.</span>
                      {item}
                    </li>
                  ))}
                </ol>
              </div>
            )
          })}
        </div>
      )}

      {/* Category filters */}
      <div className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
        {DISPLAY_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => setActiveCategory(cat)}
            className={`shrink-0 px-4 py-1.5 rounded-full text-sm font-medium transition-all ${
              activeCategory === cat
                ? "bg-emerald-500 text-white"
                : "bg-gray-100 text-gray-600 hover:bg-gray-200"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <EmptyState title={`Tidak ada produk ${activeCategory}`} description="Coba pilih kategori lain." />
      ) : (
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              rank={result.ranked!.indexOf(product)}
              onViewDetail={setSelectedProduct}
            />
          ))}
        </div>
      )}

      <ProductDetailModal product={selectedProduct} onClose={() => setSelectedProduct(null)} />
    </div>
  )
}
