import { Button } from "@/components/ui/button"
import {
  Field,
  FieldGroup,
  FieldLabel,
  FieldSet,
} from "@/components/ui/field"
import { Input } from "@/components/ui/input"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { FieldMessage } from "@/components/field-message"

import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import * as z from "zod"
import { Eye, EyeClosed } from "lucide-react"
import { useState } from "react"
import { toast } from "sonner"

const schema = z.object({
  name: z.string().trim().min(3, { message: "Name is required" }),
  email: z
    .string()
    .trim()
    .min(1, { message: "Bắt buộc nhập email" })
    .pipe(z.email({ message: "Email không đúng định dạng" })),
  password: z
    .string()
    .min(1, { message: "Bắt buộc nhập mật khẩu" })
    .min(6, { message: "Mật khẩu tối thiểu 6 ký tự" }),
  confirmPassword: z
    .string()
    .min(1, { message: "Bắt buộc xác nhận mật khẩu" }),
  phone: z
    .string()
    .regex(
      /^(03|05|07|08|09)\d{8}$/,
      "Số điện thoại không hợp lệ"
    ),
}).superRefine((data, ctx) => {
  if (data.password !== data.confirmPassword) {
    ctx.addIssue({
      code: "custom",
      path: ["confirmPassword"],
      message: "Password không khớp",
    });
  }
});

type FormData = z.infer<typeof schema>

export function RegisterForm() {
  const [showPassword, setShowPassword] = useState(false)
  const [showConfirmPassword, setShowConfirmPassword] = useState(false)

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
    toast.success("Submit Successful")
  }


  return (
    <Card className="w-full max-w-lg rounded-3xl border border-border bg-card p-2 shadow-none">
      <CardHeader className="gap-3 px-6 pt-6 pb-2">
        <CardTitle className="font-heading text-3xl font-semibold tracking-[-0.035em] text-balance">
          Register
        </CardTitle>
        <CardDescription className="max-w-sm text-sm leading-relaxed text-pretty">
          Use email and password to continue. Validation runs through Zod + RHF.
        </CardDescription>
      </CardHeader>

      <CardContent className="px-6 pt-4 pb-6">
        <form onSubmit={handleSubmit(onSubmit)}>
          <FieldGroup className="gap-7">
            <FieldSet>
              <FieldGroup className="gap-8">
                {/* Name */}
                <Field data-invalid={!!errors.name || undefined} className="gap-2">
                  <FieldLabel htmlFor="name" className="text-sm">
                    Name
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="name"
                      type="text"
                      placeholder="Your name..."
                      {...register('name')}
                    />
                    <FieldMessage message={errors.name?.message} />
                  </div>
                </Field>

                <Field data-invalid={!!errors.email || undefined} className="gap-2">
                  <FieldLabel htmlFor="email" className="text-sm">
                    Email
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="email"
                      type="text"
                      placeholder="Your email..."
                      {...register('email')}
                    />
                    <FieldMessage message={errors.email?.message} />
                  </div>
                </Field>

                <Field data-invalid={!!errors.phone || undefined} className="gap-2">
                  <FieldLabel htmlFor="phone" className="text-sm">
                    Phone
                  </FieldLabel>
                  <div className="relative">
                    <Input
                      id="phone"
                      type="text"
                      placeholder="Phone number"
                      {...register('phone')}
                    />
                    <FieldMessage message={errors.phone?.message} />
                  </div>
                </Field>

                <Field data-invalid={!!errors.password || undefined} className="gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <FieldLabel htmlFor="password">
                      Password
                    </FieldLabel>
                  </div>
                  <div className="relative">
                    <Input
                      id="password"
                      type={showPassword ? "text" : "password"}
                      placeholder="At least 6 characters"
                      className="pr-11"
                      aria-invalid={!!errors.password}
                      {...register("password")}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="absolute top-1/2 right-1.5 z-20 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowPassword((prev) => !prev)}
                      aria-label={showPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                      {showPassword ? (
                        <Eye className="size-5" />
                      ) : (
                        <EyeClosed className="size-5" />
                      )}
                    </Button>
                    <FieldMessage message={errors.password?.message} />
                  </div>
                </Field>

                <Field data-invalid={!!errors.confirmPassword || undefined} className="gap-2">
                  <div className="flex items-center justify-between gap-3">
                    <FieldLabel htmlFor="forgotPassword">
                      Confirm Password
                    </FieldLabel>
                  </div>
                  <div className="relative">
                    <Input
                      id="forgotPassword"
                      type={showConfirmPassword ? "text" : "password"}
                      placeholder="At least 6 characters"
                      className="pr-11"
                      aria-invalid={!!errors.confirmPassword}
                      {...register("confirmPassword")}
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      className="absolute top-1/2 right-1.5 z-20 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      onClick={() => setShowConfirmPassword((prev) => !prev)}
                      aria-label={showConfirmPassword ? "Ẩn mật khẩu" : "Hiện mật khẩu"}
                    >
                      {showConfirmPassword ? (
                        <Eye className="size-5" />
                      ) : (
                        <EyeClosed className="size-5" />
                      )}
                    </Button>
                    <FieldMessage message={errors.confirmPassword?.message} />
                  </div>
                </Field>

              </FieldGroup>
            </FieldSet>

            <Button
              className="h-11 w-full rounded-xl  active:scale-[0.98]"
              type="submit"
              disabled={isSubmitting}
            >
              {isSubmitting ? "Signing in..." : "Continue"}
            </Button>
          </FieldGroup>
        </form>
      </CardContent>
    </Card>
  )
}
