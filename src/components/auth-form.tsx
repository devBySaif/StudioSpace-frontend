"use client"

import * as React from "react"
import Link from "next/link"
import {
  Check,
  Eye,
  EyeOff,
  Link as LinkIcon,
  LockKeyhole,
  Mail,
  UserRound,
} from "lucide-react"

type AuthFormProps = {
  mode: "login" | "register"
}

const fieldClassName =
  "h-12 w-full min-w-0 rounded-xl border-zinc-200 bg-white pl-12 text-base shadow-none placeholder:text-zinc-400 focus-visible:border-[#193c30] focus-visible:ring-[#193c30]/20 dark:border-zinc-800 dark:bg-zinc-900 dark:placeholder:text-zinc-500"

export function AuthForm({ mode }: AuthFormProps) {
  const isRegister = mode === "register"
  const [passwordVisible, setPasswordVisible] = React.useState(false)
  const [password, setPassword] = React.useState("")
  const [notice, setNotice] = React.useState("")

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    setNotice(
      isRegister
        ? "Account registration is not connected yet."
        : "Sign-in is not connected yet."
    )
  }

  const handleGoogleSignIn = () => {
    setNotice("Google sign-in is not connected yet.")
  }

  const hasMinLength = password.length >= 8
  const hasUppercase = /[A-Z]/.test(password)
  const hasLowercase = /[a-z]/.test(password)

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
                required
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
              {[
                { label: "At least 8 characters", valid: hasMinLength },
                { label: "One uppercase letter", valid: hasUppercase },
                { label: "One lowercase letter", valid: hasLowercase },
              ].map((requirement) => (
                <li
                  key={requirement.label}
                  className="flex items-center gap-1.5"
                >
                  <Check
                    className={`size-3.5 ${
                      requirement.valid
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-zinc-400"
                    }`}
                    aria-hidden
                  />
                  {requirement.label}
                </li>
              ))}
            </ul>
          )}
        </div>

        <button
          type="submit"
          className="flex h-11 w-full items-center justify-center rounded-full bg-[#193c30] px-5 text-base font-semibold text-white transition-colors hover:bg-[#163329] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#193c30]"
        >
          {isRegister ? "Register" : "Login"}
        </button>
      </form>

      <div className="my-4 flex items-center gap-3">
        <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
        <span className="text-xs text-zinc-500 dark:text-zinc-400">
          or continue with
        </span>
        <span className="h-px flex-1 bg-zinc-200 dark:bg-zinc-800" />
      </div>

      <button
        type="button"
        onClick={handleGoogleSignIn}
        className="flex h-10 w-full items-center justify-center gap-2 rounded-full border border-zinc-200 bg-white px-5 text-sm font-medium text-zinc-900 transition-colors hover:bg-zinc-50 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-100 dark:hover:bg-zinc-800"
      >
        <svg
          viewBox="0 0 24 24"
          className="size-4"
          aria-hidden="true"
          focusable="false"
        >
          <path
            fill="#4285F4"
            d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.91 3.27-4.73 3.27-8.1z"
          />
          <path
            fill="#34A853"
            d="M12 23c2.97 0 5.46-.99 7.28-2.66l-3.57-2.77c-.99.66-2.25 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.15v2.84A11 11 0 0 0 12 23z"
          />
          <path
            fill="#FBBC05"
            d="M5.84 14.1a6.6 6.6 0 0 1-.34-2.1c0-.73.12-1.43.34-2.1V7.06H2.15A11 11 0 0 0 1 12c0 1.78.42 3.46 1.15 4.94z"
          />
          <path
            fill="#EA4335"
            d="M12 4.58c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 1.09 14.97 0 12 0A11 11 0 0 0 2.15 7.06l3.69 2.84C6.71 6.51 9.14 4.58 12 4.58z"
          />
        </svg>
        Continue with Google
      </button>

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
