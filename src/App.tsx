import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom"

import { AppSidebar } from "@/components/app-sidebar"
import { ForgotPasswordForm } from "@/components/pages/forgot-password"
import { LoginForm } from "@/components/pages/login-form"
import { RegisterForm } from "@/components/pages/register"

function App() {
  return (
    <BrowserRouter>
      <div className="flex min-h-dvh bg-background">
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:top-3 focus:left-3 focus:z-[60] focus:rounded-md focus:border focus:border-border focus:bg-card focus:px-3 focus:py-2 focus:text-sm"
        >
          Skip to content
        </a>

        <AppSidebar />

        <main
          id="main"
          className="flex flex-1 items-start justify-center overflow-y-auto px-8 py-16 sm:items-center sm:px-12 sm:py-20"
        >
          <Routes>
            <Route path="/" element={<Navigate to="/login" replace />} />
            <Route path="/login" element={<LoginForm />} />
            <Route path="/register" element={<RegisterForm />} />
            <Route path="/forgot-password" element={<ForgotPasswordForm />} />
            <Route path="*" element={<Navigate to="/login" replace />} />
          </Routes>
        </main>
      </div>
    </BrowserRouter>
  )
}

export default App
