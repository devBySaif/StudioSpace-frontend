import type { ReactNode } from "react"

import { Footer } from "@/components/footer"
import { Navbar } from "@/components/navbar"

type ProtectedPageShellProps = {
  children: ReactNode
  description: string
  title: string
}

export function ProtectedPageShell({
  children,
  description,
  title,
}: ProtectedPageShellProps) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f4] text-[#24251f] dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />
      <main className="mx-auto w-full max-w-5xl flex-1 px-4 py-10 sm:px-6 sm:py-14">
        <h1 className="font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
          {title}
        </h1>
        <p className="mt-2 text-sm text-zinc-600 sm:text-base dark:text-zinc-400">{description}</p>
        <div className="mt-8">{children}</div>
      </main>
      <Footer className="mt-0" />
    </div>
  )
}
