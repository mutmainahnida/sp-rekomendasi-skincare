import type { HTMLAttributes } from "react"
import { clsx } from "clsx"

type TBadgeProps = HTMLAttributes<HTMLSpanElement> & {
  variant?: "green" | "blue" | "yellow" | "red" | "gray"
}

export function Badge({ variant = "green", className, children, ...props }: TBadgeProps) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-emerald-100 text-emerald-700": variant === "green",
          "bg-blue-100 text-blue-700": variant === "blue",
          "bg-yellow-100 text-yellow-700": variant === "yellow",
          "bg-red-100 text-red-700": variant === "red",
          "bg-gray-100 text-gray-700": variant === "gray",
        },
        className,
      )}
      {...props}
    >
      {children}
    </span>
  )
}
