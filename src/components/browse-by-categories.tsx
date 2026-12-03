import { ArrowRight } from "lucide-react"
import Link from "next/link"
import { cn } from "cn"

import {
  STUDIO_CATEGORIES,
  STUDIO_CATEGORY_IMAGES,
} from "@/lib/studio-categories"

export type Category = {
  name: string
  image: string
}

const categories: Category[] = STUDIO_CATEGORIES.map((name) => ({
  name,
  image: STUDIO_CATEGORY_IMAGES[name],
}))

function CategoryCard({ category }: { category: Category }) {
  return (
    <Link
      href={`/studios?category=${encodeURIComponent(category.name)}`}
      className="group relative block aspect-[4/5] overflow-hidden rounded-2xl bg-zinc-900 sm:aspect-[3/4] lg:aspect-[4/5]"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={category.image}
        alt={category.name}
        className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
        loading="lazy"
      />
      <div
        className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"
        aria-hidden
      />
      <span className="absolute bottom-4 left-4 right-4 text-sm font-medium text-white sm:text-base">
        {category.name}
      </span>
    </Link>
  )
}

export function BrowseByCategories({ className }: { className?: string }) {
  return (
    <section
      className={cn("px-1 py-6 sm:py-8", className)}
      aria-labelledby="categories-heading"
    >
      <div className="mb-5 flex flex-wrap items-end justify-between gap-3 sm:mb-6">
        <h2
          id="categories-heading"
          className="font-serif text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-white"
        >
          Browse by Categories
        </h2>
        <Link
          href="/studios"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
        >
          View all
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-3">
        {categories.map((category) => (
          <CategoryCard key={category.name} category={category} />
        ))}
      </div>
    </section>
  )
}
