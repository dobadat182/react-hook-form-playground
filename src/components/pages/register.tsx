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
  username: z
    .string()
    .trim()
    .min(3, { message: "Username tối thiểu 3 ký tự" })
    .max(16, { message: "Username tối đa 16 ký tự" })
    .regex(/^[a-zA-Z0-9_]+$/, {
      message: "Chỉ dùng chữ, số và gạch dưới",
    }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Bắt buộc nhập email" })
    .pipe(z.email({ message: "Email không đúng định dạng" })),
  password: z
    .string()
    .min(1, { message: "Bắt buộc nhập mật khẩu" })
    .min(6, { message: "Mật khẩu tối thiểu 6 ký tự" }),
})

type FormData = z.infer<typeof schema>

export function RegisterForm() {
  const {
    register,
    formState: { errors, isSubmitting },
    handleSubmit,
    reset,
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: "onSubmit",
    defaultValues: {
      username: "",
      email: "",
      password: "",
    },
  })

  const onSubmit = (data: FormData) => {
    console.log(data)
    toast("Account created")
  }

  return (
    <Card className="w-full max-w-lg rounded-3xl border border-border bg-card p-2 shadow-none">
      <CardHeader className="gap-3 px-6 pt-6 pb-2">
        <p className="font-mono text-xs tracking-[0.08em] text-muted-foreground uppercase">
          Create account
        </p>
        <CardTitle className="font-heading text-3xl font-semibold tracking-[-0.035em] text-balance">
          Join Formlab
        </CardTitle>
        <CardDescription className="max-w-sm text-sm leading-relaxed text-pretty">
          Pick a username and secure it with email + password.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pt-4 pb-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="gap-7">
            <FieldSet>
              <FieldGroup className="gap-8">
                <Field data-invalid={!!errors.username || undefined} className="gap-2">
                  <FieldLabel htmlFor="username" className="text-sm">
                    Username
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="username"
                      placeholder="studio_hand"
                      autoComplete="username"
                      aria-invalid={!!errors.username}
                      {...register("username")}
                    />
                    <FieldMessage message={errors.username?.message} />
                  </div>
                </Field>

                <Field data-invalid={!!errors.email || undefined} className="gap-2">
                  <FieldLabel htmlFor="register-email" className="text-sm">
                    Email
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="register-email"
                      type="email"
                      placeholder="you@studio.dev"
                      aria-invalid={!!errors.email}
                      {...register("email")}
                    />
                    <FieldMessage message={errors.email?.message} />
                  </div>
                </Field>

                <Field data-invalid={!!errors.password || undefined} className="gap-2">
                  <FieldLabel htmlFor="register-password" className="text-sm">
                    Password
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="register-password"
                      type="password"
                      placeholder="At least 6 characters"
                      aria-invalid={!!errors.password}
                      {...register("password")}
                    />
                    <FieldMessage message={errors.password?.message} />
                  </div>
                </Field>
              </FieldGroup>
            </FieldSet>

            <div className="flex gap-3">
              <Button
                type="button"
                variant="outline"
                className="h-11 flex-1 rounded-xl text-sm"
                onClick={() => reset()}
              >
                Reset
              </Button>
              <Button
                type="submit"
                className="h-11 flex-1 rounded-xl text-sm active:scale-[0.98]"
                disabled={isSubmitting}
              >
                {isSubmitting ? "Creating..." : "Create account"}
              </Button>
            </div>

            <p className="text-center text-sm text-muted-foreground">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium text-foreground underline-offset-4 hover:underline"
              >
                Sign in
              </Link>
            </p>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
