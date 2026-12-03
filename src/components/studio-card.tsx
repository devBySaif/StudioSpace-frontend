import { ArrowRight, MapPin } from "lucide-react"
import Link from "next/link"

import type { Studio } from "@/lib/studios"

export function StudioCard({ studio }: { studio: Studio }) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-900/10 transition-shadow hover:shadow-lg dark:bg-zinc-900 dark:ring-white/10">
      <Link
        href={`/studios/${studio.id}`}
        className="relative block aspect-[16/11] overflow-hidden"
        aria-label={`View ${studio.title}`}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={studio.imageUrl}
          alt={studio.title}
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />
        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-900 shadow-sm">
          {studio.category}
        </span>
      </Link>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <Link
          href={`/studios/${studio.id}`}
          className="font-serif text-lg font-semibold tracking-tight text-zinc-900 hover:underline dark:text-white"
        >
          {studio.title}
        </Link>
        <p className="text-sm text-zinc-500">New listing · No reviews yet</p>
        <p className="text-base text-zinc-900 dark:text-white">
          <span className="font-semibold">${studio.hourlyRate}</span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400"> / hr</span>
        </p>
        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <div className="flex min-w-0 items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            <MapPin className="size-4 shrink-0" aria-hidden />
            <span className="truncate">{studio.location}</span>
          </div>
          <Link
            href={`/studios/${studio.id}`}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full border border-zinc-900/10 px-3.5 text-xs font-medium text-zinc-900 transition-colors hover:bg-zinc-900/5 dark:border-white/15 dark:text-white dark:hover:bg-white/10"
          >
            View Details
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  )
}
