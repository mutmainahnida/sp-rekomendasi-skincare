import { X, Star, ShoppingBag } from "lucide-react"
import { Badge } from "../ui/badge.tsx"
import { Button } from "../ui/button.tsx"
import type { TEnrichedProduct } from "../../libs/screening-store.ts"

const CATEGORY_LABELS: Record<string, string> = {
  pembersih: "Facial Wash",
  tabir_surya: "Sunscreen",
  krim_pagi: "Day Cream",
  krim_malam: "Night Cream",
  chemical_peel: "Chemical Peel",
}

type TProductDetailModalProps = {
  product: TEnrichedProduct | null
  onClose: () => void
}

export function ProductDetailModal({ product, onClose }: TProductDetailModalProps) {
  if (!product) return null

  const categoryLabel = CATEGORY_LABELS[product.category] ?? product.category

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl w-full max-w-md max-h-[85vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sticky top-0 bg-white border-b border-gray-100 px-6 py-4 flex items-center justify-between rounded-t-2xl">
          <h2 className="font-bold text-gray-900 truncate">{product.name}</h2>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full hover:bg-gray-100 transition-colors shrink-0"
            aria-label="Tutup"
          >
            <X className="w-4 h-4 text-gray-500" />
          </button>
        </div>

        <div className="p-6 space-y-5">
          <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-xl p-8 flex items-center justify-center">
            <ShoppingBag className="w-16 h-16 text-emerald-300" />
          </div>

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-sm font-medium">{product.rating.toFixed(1)}</span>
              <Badge variant="green">{categoryLabel}</Badge>
            </div>
            <p className="text-xl font-bold text-emerald-600">
              Rp {product.price.toLocaleString("id-ID")}
            </p>
          </div>

          <div>
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
              Skor Kecocokan
            </p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-2 rounded-full bg-gray-100 overflow-hidden">
                <div
                  className="h-full bg-emerald-500 rounded-full"
                  style={{ width: `${Math.round(product.score * 100)}%` }}
                />
              </div>
              <span className="text-sm font-bold text-emerald-600">
                {Math.round(product.score * 100)}%
              </span>
            </div>
          </div>

          {product.tags.length > 0 && (
            <div>
              <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide mb-2">
                Cocok Untuk
              </p>
              <div className="flex flex-wrap gap-1.5">
                {product.tags.map((t, i) => (
                  <Badge key={i} variant="green">
                    {t.replace(/-/g, " ")}
                  </Badge>
                ))}
              </div>
            </div>
          )}

          <Button className="w-full" onClick={onClose}>
            Tutup
          </Button>
        </div>
      </div>
    </div>
  )
}
