import type { ReactNode } from "react"

import { cn } from "@/lib/utils"

type FieldMessageProps = {
  message?: ReactNode
  className?: string
}

/** Absolute under the control — no reserved gap, no layout shift. */
export function FieldMessage({ message, className }: FieldMessageProps) {
  if (!message) return null

  return (
    <p
      role="alert"
      aria-live="polite"
      className={cn(
        "pointer-events-none absolute top-[calc(100%+0.35rem)] left-0 z-10 max-w-full truncate text-xs leading-4 text-destructive",
        className
      )}
    >
      {message}
    </p>
  )
}
