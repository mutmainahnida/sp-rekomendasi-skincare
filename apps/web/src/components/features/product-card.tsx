import { ShoppingBag, Star, Eye } from "lucide-react"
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

const CATEGORY_COLORS: Record<string, "green" | "blue" | "yellow" | "gray"> = {
  pembersih: "blue",
  tabir_surya: "yellow",
  krim_pagi: "green",
  krim_malam: "blue",
  chemical_peel: "gray",
}

type TProductCardProps = {
  product: TEnrichedProduct
  rank?: number
  onViewDetail?: (product: TEnrichedProduct) => void
}

export function ProductCard({ product, rank, onViewDetail }: TProductCardProps) {
  const categoryLabel = CATEGORY_LABELS[product.category] ?? product.category

  return (
    <div className="bg-white rounded-2xl border border-gray-100 shadow-sm hover:shadow-md transition-shadow flex flex-col">
      <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-t-2xl p-6 flex items-center justify-center min-h-36">
        <div className="text-center">
          <ShoppingBag className="w-12 h-12 text-emerald-300 mx-auto mb-1" />
          {rank !== undefined && (
            <span className="text-xs font-bold text-emerald-600 bg-emerald-100 px-2 py-0.5 rounded-full">
              #{rank + 1}
            </span>
          )}
        </div>
      </div>
      <div className="p-5 flex flex-col gap-3 flex-1">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-semibold text-gray-900 text-sm leading-tight">{product.name}</h3>
          <Badge variant={CATEGORY_COLORS[product.category] ?? "gray"}>{categoryLabel}</Badge>
        </div>
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-yellow-400 text-yellow-400" />
            <span className="text-xs font-medium text-gray-600">{product.rating.toFixed(1)}</span>
          </div>
          <span className="text-xs text-gray-400">Rp {product.price.toLocaleString("id-ID")}</span>
        </div>
        {product.tags.length > 0 && (
          <div className="flex flex-wrap gap-1">
            {product.tags.slice(0, 3).map((t) => (
              <span key={t} className="text-xs bg-emerald-50 text-emerald-600 px-2 py-0.5 rounded-full">
                {t.replace(/-/g, " ")}
              </span>
            ))}
          </div>
        )}
        <div className="flex items-center gap-1 mt-auto">
          <div className="h-1.5 flex-1 rounded-full bg-gray-100 overflow-hidden">
            <div
              className="h-full bg-emerald-500 rounded-full"
              style={{ width: `${Math.round(product.score * 100)}%` }}
            />
          </div>
          <span className="text-xs text-gray-400 w-10 text-right">
            {Math.round(product.score * 100)}%
          </span>
        </div>
        <Button variant="secondary" size="sm" className="w-full" onClick={() => onViewDetail?.(product)}>
          <Eye className="w-3.5 h-3.5" />
          Lihat Detail
        </Button>
      </div>
    </div>
  )
}
