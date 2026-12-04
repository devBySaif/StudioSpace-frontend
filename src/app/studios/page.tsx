import type { Metadata } from "next"
import Link from "next/link"
import { Suspense } from "react"

import { Footer } from "@/components/footer"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Navbar } from "@/components/navbar"
import { StudioDirectory } from "@/components/studio-directory"
import { getStudios } from "@/lib/studios"

export const metadata: Metadata = {
  title: "Explore Studios | StudioSpace",
  description: "Find and explore creative studios listed on StudioSpace.",
}

type StudiosSearchParams = PageProps<"/studios">["searchParams"]

export default function StudiosPage({
  searchParams,
}: PageProps<"/studios">) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f4] text-[#24251f] dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-3 py-5 sm:px-5 sm:py-7 lg:px-7">
        <section className="flex flex-col items-center justify-between gap-5 rounded-2xl border border-[#eee9e1] bg-[#f2efe8] p-5 sm:flex-row sm:p-8">
          <div>
            <p className="text-sm font-medium text-[#69705d]">StudioSpace</p>
            <h1 className="mt-1 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
              Explore Studios
            </h1>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[#69675f] sm:text-base">
              Find a creative space for your next project, from photography and
              podcasting to dance and art.
            </p>
            <Link
              href="/add-studio"
              className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-[#1b3a2b] px-5 text-sm font-medium text-[#f7f5f0] hover:bg-[#1b3a2b]/90"
            >
              List your studio
            </Link>
          </div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1000&q=80"
            alt="Bright creative studio with photography equipment"
            className="h-36 w-full rounded-xl object-cover sm:h-40 sm:w-72"
          />
        </section>
        <Suspense
          fallback={
            <LoadingSpinner
              label="Loading studios..."
              className="min-h-[40vh]"
            />
          }
        >
          <StudioDirectoryContent searchParams={searchParams} />
        </Suspense>
      </main>
      <Footer className="mt-0" />
    </div>
  )
}

async function StudioDirectoryContent({
  searchParams,
}: {
  searchParams: StudiosSearchParams
}) {
  const [params, studios] = await Promise.all([
    searchParams,
    getStudios({ limit: 200 }),
  ])
  const category = Array.isArray(params.category)
    ? params.category[0] ?? ""
    : params.category ?? ""

  return <StudioDirectory studios={studios} initialCategory={category} />
}
