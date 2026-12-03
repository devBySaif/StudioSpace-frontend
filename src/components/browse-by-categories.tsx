import { ArrowRight } from "lucide-react"
import { cn } from "cn"

export type Category = {
  id: string
  name: string
  image: string
}

/** Replace with API data when backend is ready. */
const categories: Category[] = [
  {
    id: "photo",
    name: "Photo Studio",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "music",
    name: "Music Studio",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "podcast",
    name: "Podcast Studio",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "film",
    name: "Film Studio",
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=800&q=80",
  },
  {
    id: "dance",
    name: "Dance Studio",
    image:
      "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=800&q=80",
  },
]

function CategoryCard({ category }: { category: Category }) {
  return (
    <a
      href="#"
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
    </a>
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
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
        >
          View all
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
        {categories.map((category) => (
          <CategoryCard key={category.id} category={category} />
        ))}
      </div>
    </section>
  )
}
