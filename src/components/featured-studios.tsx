import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { cn } from "cn"

import { StudioCard } from "@/components/studio-card"
import { getStudios } from "@/lib/studios"

export async function FeaturedStudios({
  className,
}: {
  className?: string
}) {
  const studios = await getStudios({ limit: 6 })

  return (
    <section
      id="featured-studios"
      className={cn(
        "scroll-mt-20 rounded-[20px] border border-zinc-900/5 bg-[#f7f5f0] px-4 py-8 sm:rounded-[24px] sm:px-6 sm:py-10 md:rounded-[28px] md:px-8 md:py-12 dark:border-white/10 dark:bg-zinc-950",
        className
      )}
      aria-labelledby="featured-studios-heading"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <div>
          <h2
            id="featured-studios-heading"
            className="font-serif text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-white"
          >
            Featured Studios
          </h2>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Creative spaces recently published by their hosts.
          </p>
        </div>
      </div>

      {studios.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
          {studios.map((studio) => (
            <StudioCard key={studio.id} studio={studio} compact />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white px-5 py-10 text-center dark:border-zinc-700 dark:bg-zinc-900">
          <p className="font-medium text-zinc-900 dark:text-white">
            No studios have been published yet.
          </p>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Once a host publishes a studio, it will appear here.
          </p>
          <Link
            href="/add-studio"
            className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-[#1b3a2b] px-5 text-sm font-medium text-[#f7f5f0] hover:bg-[#1b3a2b]/90"
          >
            Add a Studio
          </Link>
        </div>
      )}

      <div className="mt-7 flex justify-center sm:mt-9">
        <Link
          href="/studios"
          className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#1b3a2b] px-7 py-3 text-base font-semibold text-[#f7f5f0] transition-colors hover:bg-[#1b3a2b]/90 sm:min-h-14 sm:w-auto sm:min-w-64 sm:px-9"
        >
          View All Studios
          <ArrowRight className="size-5" aria-hidden />
        </Link>
      </div>
    </section>
  )
}
