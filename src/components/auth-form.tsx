"use client"

import * as React from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import {
  Check,
  Eye,
  EyeOff,
  Link as LinkIcon,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react"
import { z } from "zod"

import { toast } from "@/components/ui/toast"
import { authClient } from "@/lib/auth-client"

type AuthFormProps = {
  mode: "login" | "register"
}

const fieldClassName =
  "h-12 w-full min-w-0 rounded-xl border-zinc-200 bg-white pl-12 text-base shadow-none placeholder:text-zinc-400 focus-visible:border-[#193c30] focus-visible:ring-[#193c30]/20 dark:border-zinc-800 dark:bg-zinc-900 dark:placeholder:text-zinc-500"

const passwordSchema = z
  .string()
  .min(6, "Password must be at least 6 characters.")
  .regex(/[A-Z]/, "Include at least one uppercase letter (A–Z).")
  .regex(/[a-z]/, "Include at least one lowercase letter (a–z).")

const emailSchema = z
  .string()
  .trim()
  .min(1, "Email is required.")
  .email("Enter a valid email address.")

const credentialsSchema = z.object({
  email: emailSchema,
  password: z.string().min(1, "Password is required."),
})

const loginSchema = credentialsSchema

const registrationSchema = credentialsSchema.extend({
  name: z
    .string()
    .trim()
    .min(2, "Name must be at least 2 characters.")
    .max(80, "Name must be 80 characters or fewer."),
  password: passwordSchema,
})

type AuthField = "name" | "email" | "password"
type AuthFieldErrors = Partial<Record<AuthField, string>>

export function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register"
  const router = useRouter()
  const [passwordVisible, setPasswordVisible] = React.useState(false)
  const [password, setPassword] = React.useState("")
  const [fieldErrors, setFieldErrors] = React.useState<AuthFieldErrors>({})
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()

    const formData = new FormData(event.currentTarget)
    const name = String(formData.get("name") ?? "")
    const email = String(formData.get("email") ?? "")
    const values = { name, email, password }
    const validation = isRegister
      ? registrationSchema.safeParse(values)
      : loginSchema.safeParse({ email, password })

    if (!validation.success) {
      const nextErrors: AuthFieldErrors = {}
      for (const issue of validation.error.issues) {
        const field = issue.path[0]
        if (
          (field === "name" || field === "email" || field === "password") &&
          !nextErrors[field]
        ) {
          nextErrors[field] = issue.message
        }
      }
      setFieldErrors(nextErrors)
      return
    }

    setFieldErrors({})
    setIsSubmitting(true)
    const validatedEmail = validation.data.email
    const validatedPassword = validation.data.password

    try {
      const result = isRegister
        ? await authClient.signUp.email({
            name: name.trim(),
            email: validatedEmail,
            password: validatedPassword,
            callbackURL: "/login",
            ...(formData.get("photoUrl")
              ? { image: String(formData.get("photoUrl")) }
              : {}),
          })
        : await authClient.signIn.email({
            email: validatedEmail,
            password: validatedPassword,
            callbackURL: "/",
          })

      if (result.error) {
        toast.add({
          type: "error",
          title: isRegister ? "Registration failed" : "Login failed",
          description: result.error.message ?? "Please try again.",
        })
        return
      }

      toast.add({
        type: "success",
        title: isRegister ? "Account created" : "Welcome back",
        description: isRegister
          ? "Please log in with your new credentials."
          : "You are now signed in.",
      })
      router.replace(isRegister ? "/login" : "/")
      router.refresh()
    } catch (error) {
      toast.add({
        type: "error",
        title: isRegister ? "Registration failed" : "Login failed",
        description:
          error instanceof Error
            ? error.message
            : "Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleGoogleSignIn = async () => {
    setIsSubmitting(true)

    try {
      const { error } = await authClient.signIn.social({
        provider: "google",
        callbackURL: "/",
      })

      if (error) {
        toast.add({
          type: "error",
          title: "Google sign-in failed",
          description: error.message ?? "Please try again.",
        })
      }
    } catch (error) {
      toast.add({
        type: "error",
        title: "Google sign-in failed",
        description:
          error instanceof Error ? error.message : "Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  const hasMinLength = password.length >= 6
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)

  function clearFieldError(field: AuthField) {
    setFieldErrors((current) => ({ ...current, [field]: undefined }))
  }

  function requirementClass(isMet: boolean) {
    return `size-3.5 ${isMet ? "text-emerald-600 dark:text-emerald-400" : "text-zinc-400"}`
  }

  return (
    <>
      <form className="space-y-3" onSubmit={handleSubmit} noValidate>
        {isRegister && (
          <div className="space-y-1">
            <label
              htmlFor="full-name"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Full Name
            </label>
            <div className="relative">
              <UserRound
                className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-zinc-400"
                aria-hidden
              />
              <input
                id="full-name"
                name="name"
                type="text"
                autoComplete="name"
                placeholder="Maya Lin"
                aria-invalid={Boolean(fieldErrors.name)}
                aria-describedby={fieldErrors.name ? "name-error" : undefined}
                onChange={() => clearFieldError("name")}
                className={`${fieldClassName} ${fieldErrors.name ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20" : ""}`}
              />
            </div>
            {fieldErrors.name && (
              <p id="name-error" role="alert" className="text-sm text-red-600">
                {fieldErrors.name}
              </p>
            )}
          </div>
        )}

        <div className="space-y-1">
          <label
            htmlFor="email"
            className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
          >
            Email Address
          </label>
          <div className="relative">
            <Mail
              className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-zinc-400"
              aria-hidden
            />
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              placeholder={
                isRegister ? "maya@studiospace.io" : "producer@studiospace.io"
              }
              aria-invalid={Boolean(fieldErrors.email)}
              aria-describedby={fieldErrors.email ? "email-error" : undefined}
              onChange={() => clearFieldError("email")}
              className={`${fieldClassName} ${fieldErrors.email ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20" : ""}`}
            />
          </div>
          {fieldErrors.email && (
            <p id="email-error" role="alert" className="text-sm text-red-600">
              {fieldErrors.email}
            </p>
          )}
        </div>

        {isRegister && (
          <div className="space-y-1">
            <label
              htmlFor="photo-url"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Photo URL
            </label>
            <div className="relative">
              <LinkIcon
                className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-zinc-400"
                aria-hidden
              />
              <input
                id="photo-url"
                name="photoUrl"
                type="url"
                autoComplete="url"
                placeholder="https://..."
                className={fieldClassName}
              />
            </div>
          </div>
        )}

        <div className="space-y-1">
          <div className="flex items-center justify-between gap-3">
            <label
              htmlFor="password"
              className="block text-sm font-medium text-zinc-700 dark:text-zinc-300"
            >
              Password
            </label>
            {!isRegister && (
              <button
                type="button"
                  onClick={() =>
                    toast.add({
                      type: "info",
                      title: "Password reset unavailable",
                      description: "Password reset is not connected yet.",
                    })
                  }
                className="text-sm font-medium text-[#193c30] hover:underline dark:text-[#d9e3cb]"
              >
                Forgot Password?
              </button>
            )}
          </div>
          <div className="relative">
            <LockKeyhole
              className="absolute top-1/2 left-4 size-5 -translate-y-1/2 text-zinc-400"
              aria-hidden
            />
            <input
              id="password"
              name="password"
              type={passwordVisible ? "text" : "password"}
              autoComplete={isRegister ? "new-password" : "current-password"}
              placeholder={
                isRegister ? "Create a strong password" : "Enter your password"
              }
              aria-invalid={Boolean(fieldErrors.password)}
              aria-describedby={
                fieldErrors.password
                  ? "password-error"
                  : isRegister
                    ? "password-requirements"
                    : undefined
              }
              value={password}
              onChange={(event) => {
                setPassword(event.target.value)
                clearFieldError("password")
              }}
              className={`${fieldClassName} pr-10 ${fieldErrors.password ? "border-red-500 focus-visible:border-red-500 focus-visible:ring-red-500/20" : ""}`}
            />
            <button
              type="button"
              aria-label={passwordVisible ? "Hide password" : "Show password"}
              onClick={() => setPasswordVisible((visible) => !visible)}
              className="absolute top-1/2 right-2 flex size-7 -translate-y-1/2 items-center justify-center rounded text-zinc-500 hover:bg-zinc-100 dark:hover:bg-zinc-800"
            >
              {passwordVisible ? (
                <EyeOff className="size-4" aria-hidden />
              ) : (
                <Eye className="size-4" aria-hidden />
              )}
            </button>
          </div>

          {fieldErrors.password && (
            <p
              id="password-error"
              role="alert"
              className="text-sm text-red-600"
            >
              {fieldErrors.password}
            </p>
          )}
          {isRegister && (
            <ul
              id="password-requirements"
              className="space-y-1 pt-1 text-xs text-zinc-500 dark:text-zinc-400"
            >
              <li className="flex items-center gap-1.5">
                <Check
                  className={requirementClass(hasUppercase)}
                  aria-hidden
                />
                At least one uppercase letter (A–Z)
              </li>
              <li className="flex items-center gap-1.5">
                <Check
                  className={requirementClass(hasLowercase)}
                  aria-hidden
                />
                At least one lowercase letter (a–z)
              </li>
              <li className="flex items-center gap-1.5">
                <Check
                  className={requirementClass(hasMinLength)}
                  aria-hidden
                />
                At least 6 characters
              </li>
            </ul>
          )}
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="flex h-11 w-full items-center justify-center rounded-full bg-[#193c30] px-5 text-base font-semibold text-white transition-colors hover:bg-[#163329] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193c30] disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isSubmitting
            ? "Please wait..."
            : isRegister
              ? "Register"
              : "Login"}
        </button>
      </form>

      <div className="mt-5">
          <div className="flex items-center gap-3" aria-hidden>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
            <span className="text-xs text-zinc-500">OR</span>
            <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
          </div>
          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isSubmitting}
            className="mt-4 flex h-11 w-full items-center justify-center gap-3 rounded-full border border-zinc-300 bg-white px-5 text-sm font-medium text-zinc-800 transition-colors hover:bg-zinc-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="https://developers.google.com/identity/images/g-logo.png"
              alt=""
              className="size-5"
            />
            {isSubmitting
              ? "Connecting to Google..."
              : isRegister
                ? "Sign up with Google"
                : "Sign in with Google"}
          </button>
      </div>

      <p className="mt-4 text-center text-xs text-zinc-600 dark:text-zinc-400">
        {isRegister ? (
          <>
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#193c30] hover:underline dark:text-[#d9e3cb]"
            >
              Login
            </Link>
          </>
        ) : (
          <>
            Don&apos;t have an account?{" "}
            <Link
              href="/register"
              className="font-semibold text-[#193c30] hover:underline dark:text-[#d9e3cb]"
            >
              Register
            </Link>
          </>
        )}
      </p>
    </>
  )
}
