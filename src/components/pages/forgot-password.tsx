import { Link } from "react-router-dom"
import { toast } from "sonner"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import { FieldMessage } from "@/components/field-message"

const schema = z.object({
  email: z
    .string()
    .trim()
    .min(1, { message: "Bắt buộc nhập email" })
    .pipe(z.email({ message: "Email không đúng định dạng" })),
})

type FormData = z.infer<typeof schema>

export function ForgotPasswordForm() {
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onSubmit",
  })

  const onSubmit = (data: FormData) => {
    console.log(data)
    toast("Reset link sent")
  }

  return (
    <Card className="w-full max-w-lg rounded-3xl border border-border bg-card p-2 shadow-none">
      <CardHeader className="gap-3 px-6 pt-6 pb-2">
        <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
          Recovery
        </p>
        <CardTitle className="font-heading text-3xl font-semibold tracking-[-0.035em] text-balance">
          Reset your password
        </CardTitle>
        <CardDescription className="max-w-sm text-sm leading-relaxed text-pretty">
          Enter the email on your account. We will send a one-time reset link.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pt-4 pb-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="gap-7">
            <FieldSet>
              <Field data-invalid={!!errors.email || undefined} className="gap-2">
                <FieldLabel htmlFor="forgot-email" className="text-sm">
                  Email
                </FieldLabel>
                <div className="relative">
                    <Input
                      id="forgot-email"
                      type="email"
                      placeholder="you@studio.dev"
                      aria-invalid={!!errors.email}
                      {...register("email")}
                    />
                  <FieldMessage message={errors.email?.message} />
                </div>
              </Field>
            </FieldSet>

            <Button
              className="h-11 w-full rounded-xl text-sm active:scale-[0.98]"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Sending..." : "Send reset link"}
            </Button>

            <p className="text-center text-sm text-muted-foreground">
              <Link
                to="/login"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Back to sign in
              </Link>
            </p>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
