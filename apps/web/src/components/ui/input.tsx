import type { InputHTMLAttributes } from "react"
import { forwardRef } from "react"
import { clsx } from "clsx"

type TInputProps = InputHTMLAttributes<HTMLInputElement> & {
  label?: string
  error?: string
}

export const Input = forwardRef<HTMLInputElement, TInputProps>(
  ({ label, error, className, id, ...props }, ref) => {
    const inputId = id ?? label?.toLowerCase().replace(/\s+/g, "-")
    return (
      <div className="flex flex-col gap-1.5">
        {label && (
          <label htmlFor={inputId} className="text-sm font-medium text-gray-700">
            {label}
          </label>
        )}
        <input
          ref={ref}
          id={inputId}
          className={clsx(
            "w-full rounded-xl border px-4 py-2.5 text-sm transition-colors outline-none",
            "focus:ring-2 focus:ring-emerald-500 focus:border-transparent",
            error
              ? "border-red-400 bg-red-50 focus:ring-red-400"
              : "border-gray-200 bg-white hover:border-gray-300",
            className,
          )}
          {...props}
        />
        {error && <p className="text-xs text-red-500">{error}</p>}
      </div>
    )
  },
)
Input.displayName = "Input"
