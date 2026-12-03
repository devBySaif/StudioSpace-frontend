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

import { authClient } from "@/lib/auth-client"

type AuthFormProps = {
  mode: "login" | "register"
  callbackURL?: string
}

function getSafeCallbackURL(callbackURL?: string) {
  if (!callbackURL) return "/dashboard"

  try {
    const target = new URL(callbackURL, window.location.origin)
    if (target.origin !== window.location.origin) return "/dashboard"
    return `${target.pathname}${target.search}${target.hash}`
  } catch {
    return "/dashboard"
  }
}

const fieldClassName =
  "h-12 w-full min-w-0 rounded-xl border-zinc-200 bg-white pl-12 text-base shadow-none placeholder:text-zinc-400 focus-visible:border-[#193c30] focus-visible:ring-[#193c30]/20 dark:border-zinc-800 dark:bg-zinc-900 dark:placeholder:text-zinc-500"

export function AuthForm({ mode, callbackURL }: AuthFormProps) {
  const isRegister = mode === "register"
  const router = useRouter()
  const [passwordVisible, setPasswordVisible] = React.useState(false)
  const [password, setPassword] = React.useState("")
  const [notice, setNotice] = React.useState("")
  const [isSubmitting, setIsSubmitting] = React.useState(false)

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice("")
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const redirectTo = getSafeCallbackURL(callbackURL)
    const email = String(formData.get("email") ?? "")

    try {
      const result = isRegister
        ? await authClient.signUp.email({
            name: String(formData.get("name") ?? ""),
            email,
            password,
            callbackURL: redirectTo,
            ...(formData.get("photoUrl")
              ? { image: String(formData.get("photoUrl")) }
              : {}),
          })
        : await authClient.signIn.email({
            email,
            password,
            callbackURL: redirectTo,
          })

      if (result.error) {
        setNotice(result.error.message ?? "Authentication failed.")
        return
      }

      router.replace(redirectTo)
      router.refresh()
    } catch (error) {
      setNotice(
        error instanceof Error
          ? error.message
          : "Authentication failed. Please try again."
      )
    } finally {
      setIsSubmitting(false)
    }
  }

  const hasMinLength = password.length >= 8

  return (
    <>
      <form className="space-y-3" onSubmit={handleSubmit}>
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
                required
                className={fieldClassName}
              />
            </div>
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
              required
              className={fieldClassName}
            />
          </div>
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
                  setNotice("Password reset is not connected yet.")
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
              minLength={8}
              required
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              className={`${fieldClassName} pr-10`}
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

          {isRegister && (
            <ul className="space-y-1 pt-1 text-xs text-zinc-500 dark:text-zinc-400">
              <li className="flex items-center gap-1.5">
                <Check
                  className={`size-3.5 ${
                    hasMinLength
                      ? "text-emerald-600 dark:text-emerald-400"
                      : "text-zinc-400"
                  }`}
                  aria-hidden
                />
                At least 8 characters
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

      {notice && (
        <p
          role="status"
          className="mt-4 rounded-md bg-amber-50 px-3 py-2 text-center text-xs text-amber-900 dark:bg-amber-950/40 dark:text-amber-200"
        >
          {notice}
        </p>
      )}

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
