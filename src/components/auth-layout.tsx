import Image from "next/image"
import Link from "next/link"
import type { ReactNode } from "react"
import { ArrowLeft } from "lucide-react"

type AuthLayoutProps = {
  children: ReactNode
  description: string
  heading: string
  panelDescription: string
  panelHeading: string
}

export function AuthLayout({
  children,
  description,
  heading,
  panelDescription,
  panelHeading,
}: AuthLayoutProps) {
  return (
    <main className="grid min-h-screen bg-[#f7f5f0] text-zinc-900 dark:bg-black dark:text-zinc-100 md:grid-cols-2">
      <section className="relative hidden min-h-screen overflow-hidden bg-zinc-950 md:block">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: 'url("/auth-studio.png")',
          }}
          aria-hidden
        />
        <div
          className="absolute inset-0 bg-gradient-to-tr from-black/80 via-black/45 to-black/20"
          aria-hidden
        />
        <div className="relative flex min-h-screen flex-col items-center justify-center px-8 py-12 text-center sm:px-12 lg:px-16">
          <h1 className="mx-auto max-w-xl font-serif text-5xl font-semibold tracking-tight text-white sm:text-6xl">
            {panelHeading}
          </h1>
          <p className="mx-auto mt-3 max-w-md text-lg leading-relaxed text-white/85 sm:text-xl">
            {panelDescription}
          </p>
        </div>
      </section>

      <section className="relative flex min-h-screen justify-center px-5 py-4 sm:px-8">
        <div className="w-full max-w-xl">
          <div className="mb-4 flex items-center justify-between">
            <Link
              href="/"
              aria-label="StudioSpace home"
              className="inline-flex items-center gap-2"
            >
              <Image
                src="/logo.svg"
                alt=""
                width={32}
                height={32}
                className="size-8"
              />
              <span className="font-serif text-lg font-semibold tracking-tight text-[#1f2d1a] dark:text-[#f7f5f0]">
                StudioSpace
              </span>
            </Link>
            <Link
              href="/"
              className="inline-flex h-9 items-center gap-2 rounded-full border border-zinc-200 px-4 text-sm font-medium text-zinc-700 transition-colors hover:bg-zinc-100 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-800"
            >
              <ArrowLeft className="size-4" aria-hidden />
              Back to Home
            </Link>
          </div>

          <div className="mb-4">
            <h2 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              {heading}
            </h2>
            <p className="mt-1.5 text-base text-zinc-600 dark:text-zinc-400">
              {description}
            </p>
          </div>

          {children}
        </div>
      </section>
    </main>
  )
}
