import { ArrowRight, Heart, MapPin, Star } from "lucide-react"
import Link from "next/link"
import { cn } from "cn"

/** Replace `featuredStudios` with API data later; keep this shape. */
export type Studio = {
  id: string
  name: string
  category: string
  image: string
  rating: number
  reviews: number
  price: number
  location: string
}

const featuredStudios: Studio[] = [
  {
    id: "1",
    name: "The Lumina Studio",
    category: "Photo Studio",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviews: 124,
    price: 80,
    location: "New York, NY",
  },
  {
    id: "2",
    name: "The Pod House",
    category: "Podcast Room",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviews: 89,
    price: 45,
    location: "Los Angeles, CA",
  },
  {
    id: "3",
    name: "Harmony Studio",
    category: "Music Suite",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    reviews: 76,
    price: 78,
    location: "Chicago, IL",
  },
  {
    id: "4",
    name: "The Creative Loft",
    category: "Art Workshop",
    image:
      "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
    rating: 4.7,
    reviews: 62,
    price: 50,
    location: "Austin, TX",
  },
  {
    id: "5",
    name: "The Production Hub",
    category: "Sound Stage",
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    reviews: 71,
    price: 98,
    location: "Atlanta, GA",
  },
  {
    id: "6",
    name: "The White Room",
    category: "Photo Studio",
    image:
      "https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=1200&q=80",
    rating: 4.6,
    reviews: 54,
    price: 65,
    location: "Seattle, WA",
  },
]

function StudioCard({ studio }: { studio: Studio }) {
  return (
    <article     className="group flex flex-col overflow-hidden rounded-2xl bg-white ring-1 ring-zinc-900/10 transition-shadow hover:shadow-lg dark:bg-zinc-900 dark:ring-white/10">
      <div className="relative aspect-[16/11] overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={studio.image}
          alt={studio.name}
          className="absolute inset-0 size-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
        />

        <span className="absolute bottom-3 left-3 rounded-full bg-white px-3 py-1 text-xs font-medium text-zinc-900 shadow-sm dark:bg-zinc-100">
          {studio.category}
        </span>

        <button
          type="button"
          aria-label={`Save ${studio.name}`}
          className="absolute top-3 right-3 flex size-9 items-center justify-center rounded-full bg-white text-zinc-700 shadow-sm transition-colors hover:text-red-500 dark:bg-zinc-900 dark:text-zinc-200"
        >
          <Heart className="size-4" aria-hidden />
        </button>
      </div>

      <div className="flex flex-1 flex-col gap-2.5 p-4">
        <h3 className="font-serif text-lg font-semibold tracking-tight text-zinc-900 dark:text-white">
          {studio.name}
        </h3>

        <div className="flex items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
          <Star
            className="size-4 fill-amber-400 text-amber-400"
            aria-hidden
          />
          <span className="font-medium text-zinc-900 dark:text-white">
            {studio.rating.toFixed(1)}
          </span>
          <span>({studio.reviews} reviews)</span>
        </div>

        <p className="text-base text-zinc-900 dark:text-white">
          <span className="font-semibold">${studio.price}</span>
          <span className="text-sm text-zinc-500 dark:text-zinc-400"> / hr</span>
        </p>

        <div className="mt-auto flex items-center justify-between gap-3 pt-2">
          <div className="flex min-w-0 items-center gap-1.5 text-sm text-zinc-600 dark:text-zinc-400">
            <MapPin className="size-4 shrink-0" aria-hidden />
            <span className="truncate">{studio.location}</span>
          </div>

          <Link
            href={`/bookings/new?studio=${encodeURIComponent(studio.id)}`}
            className="inline-flex h-8 shrink-0 items-center gap-1.5 rounded-full bg-[#1b3a2b] px-3.5 text-xs font-medium text-[#f7f5f0] transition-colors hover:bg-[#1b3a2b]/90 dark:bg-[#f7f5f0] dark:text-[#1b3a2b] dark:hover:bg-[#f7f5f0]/90"
          >
            Book Now
            <ArrowRight className="size-3.5" aria-hidden />
          </Link>
        </div>
      </div>
    </article>
  )
}

export function FeaturedStudios({ className }: { className?: string }) {
  return (
    <section
      id="explore"
      className={cn(
        "rounded-[20px] border border-zinc-900/5 bg-[#f7f5f0] px-4 py-8 sm:rounded-[24px] sm:px-6 sm:py-10 md:rounded-[28px] md:px-8 md:py-12 dark:border-white/10 dark:bg-zinc-950",
        className
      )}
      aria-labelledby="featured-studios-heading"
    >
      <div className="mb-6 flex flex-wrap items-end justify-between gap-3 sm:mb-8">
        <h2
          id="featured-studios-heading"
          className="font-serif text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-white"
        >
          Featured Studios
        </h2>
        <a
          href="#"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
        >
          View all
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6">
        {featuredStudios.map((studio) => (
          <StudioCard key={studio.id} studio={studio} />
        ))}
      </div>
    </section>
  )
}
