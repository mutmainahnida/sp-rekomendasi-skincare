type TProgressProps = {
  value: number
  max?: number
  label?: string
}

export function Progress({ value, max = 100, label }: TProgressProps) {
  const pct = Math.min(100, Math.max(0, (value / max) * 100))
  return (
    <div className="flex flex-col gap-1.5">
      {label && (
        <div className="flex justify-between text-sm text-gray-500">
          <span>{label}</span>
          <span>{value} / {max}</span>
        </div>
      )}
      <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
        <div
          className="h-full bg-emerald-500 rounded-full transition-all duration-500"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  )
}
