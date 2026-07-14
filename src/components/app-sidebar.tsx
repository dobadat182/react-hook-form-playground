import { NavLink } from "react-router-dom"
import { Key, SignIn, UserPlus } from "@phosphor-icons/react"

import { cn } from "@/lib/utils"

const links = [
  { to: "/login", label: "Sign in", icon: SignIn },
  { to: "/register", label: "Create account", icon: UserPlus },
  { to: "/forgot-password", label: "Reset password", icon: Key },
] as const

export function AppSidebar() {
  return (
    <aside className="flex h-dvh w-64 shrink-0 flex-col border-r border-border bg-sidebar">
      <div className="border-b border-border px-6 py-8">
        <p className="font-heading text-2xl font-semibold tracking-[-0.03em] text-foreground">
          Formlab
        </p>
        <p className="mt-2 text-xs leading-relaxed text-muted-foreground">
          RHF × Zod playground
        </p>
      </div>

      <nav aria-label="Primary" className="flex flex-1 flex-col gap-2 p-4">
        {links.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              cn(
                "flex items-center gap-3 rounded-2xl px-4 py-3 text-sm font-medium transition-colors duration-200",
                isActive
                  ? "bg-primary text-primary-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground active:scale-[0.98]"
              )
            }
          >
            <Icon weight="bold" className="size-5 shrink-0" />
            {label}
          </NavLink>
        ))}
      </nav>

      <div className="border-t border-border px-6 py-5">
        <p className="font-mono text-xs tracking-wide text-muted-foreground uppercase">
          Workspace
        </p>
      </div>
    </aside>
  )
}
