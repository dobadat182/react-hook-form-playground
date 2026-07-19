import * as React from "react"
import { Input as InputPrimitive } from "@base-ui/react/input"

import { cn } from "@/lib/utils"

function Input({ className, type, ...props }: React.ComponentProps<"input">) {
  return (
    <InputPrimitive
      type={type}
      data-slot="input"
      className={cn(
        "h-11 w-full min-w-0 rounded-2xl border border-transparent bg-muted px-3.5 text-base leading-normal text-foreground shadow-none transition-[background-color,border-color,box-shadow] duration-200 outline-none",
        "placeholder:text-muted-foreground/70",
        "hover:bg-[#ecebe7]",
        "focus-visible:border-border focus-visible:bg-card focus-visible:shadow-[0_0_0_3px_rgba(17,17,17,0.06)]",
        "disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50",
        "aria-invalid:border-[#f0c4c3] aria-invalid:bg-[#fdebec] aria-invalid:focus-visible:shadow-[0_0_0_3px_rgba(159,47,45,0.12)]",
        "file:mr-3 file:inline-flex file:h-7 file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground",
        className
      )}
      {...props}
    />
  )
}

export { Input }
