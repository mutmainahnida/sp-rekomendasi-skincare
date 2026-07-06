import type { ButtonHTMLAttributes } from "react"
import { clsx } from "clsx"

type TButtonProps = ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "danger" | "ghost"
  size?: "sm" | "md" | "lg"
  loading?: boolean
}

export function Button({
  variant = "primary",
  size = "md",
  loading,
  disabled,
  className,
  children,
  ...props
}: TButtonProps) {
  return (
    <button
      disabled={disabled ?? loading}
      className={clsx(
        "inline-flex items-center justify-center gap-2 rounded-xl font-semibold transition-all focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
        {
          "bg-emerald-500 text-white hover:bg-emerald-600 focus:ring-emerald-500": variant === "primary",
          "bg-white text-emerald-700 border border-emerald-200 hover:bg-emerald-50 focus:ring-emerald-300": variant === "secondary",
          "bg-red-500 text-white hover:bg-red-600 focus:ring-red-500": variant === "danger",
          "text-gray-600 hover:bg-gray-100 focus:ring-gray-300": variant === "ghost",
          "px-3 py-1.5 text-sm": size === "sm",
          "px-5 py-2.5 text-sm": size === "md",
          "px-7 py-3.5 text-base": size === "lg",
        },
        className,
      )}
      {...props}
    >
      {loading && (
        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none">
          <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
          <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
        </svg>
      )}
      {children}
    </button>
  )
}
