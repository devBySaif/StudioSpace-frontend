import Image from "next/image"
import {
  ArrowRight,
  CalendarCheck2,
  Search,
  Sparkles,
  Star,
} from "lucide-react"
import Link from "next/link"
import { cn } from "cn"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"

const benefits = [
  {
    title: "Find your space",
    description: "Explore real creative studios shared by local hosts.",
    icon: Search,
  },
  {
    title: "Book with clarity",
    description: "Compare location, amenities, capacity, and hourly pricing.",
    icon: CalendarCheck2,
  },
  {
    title: "Make something great",
    description: "Spend less time searching and more time creating.",
    icon: Sparkles,
  },
] as const

const reviews = [
  {
    name: "Maya R.",
    role: "Photographer",
    initials: "MR",
    avatar: "https://i.pravatar.cc/120?img=47",
    quote:
      "Found the perfect daylight studio for our product shoot. It was easy to compare spaces before booking.",
  },
  {
    name: "Nadia K.",
    role: "Podcast creator",
    initials: "NK",
    avatar: "https://i.pravatar.cc/120?img=44",
    quote:
      "The listing had the details we needed, and the clear hourly rate made planning our session simple.",
  },
  {
    name: "Alex T.",
    role: "Filmmaker",
    initials: "AT",
    avatar: "https://i.pravatar.cc/120?img=12",
    quote:
      "We found a space that fit our crew and equipment without spending hours searching.",
  },
  {
    name: "Jordan L.",
    role: "Creative producer",
    initials: "JL",
    avatar: "https://i.pravatar.cc/120?img=33",
    quote:
      "A convenient way to discover local studios and find the right setup for a new project.",
  },
] as const

export function AboutUs({ className }: { className?: string }) {
  return (
    <section
      id="about"
      className={cn(
        "grid w-full max-w-full min-w-0 grid-cols-1 scroll-mt-20 gap-3 overflow-x-clip py-3 sm:gap-5 sm:py-6 lg:grid-cols-2",
        className
      )}
      aria-labelledby="about-heading"
    >
      <div className="relative w-full min-w-0 min-h-[220px] overflow-hidden rounded-[20px] bg-zinc-900 sm:min-h-[320px] sm:rounded-[24px] lg:min-h-[380px]">
        <Image
          src="/about-recording-studio.png"
          alt="Warmly lit music recording studio with a mixing console"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex w-full min-w-0 max-w-full flex-col justify-center overflow-hidden rounded-[20px] border border-zinc-900/5 bg-[#f7f5f0] px-4 py-5 sm:rounded-[24px] sm:px-8 sm:py-7 dark:border-white/10 dark:bg-zinc-950">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#59644d] uppercase dark:text-[#d3dfc5]">
          About StudioSpace
        </p>
        <h2
          id="about-heading"
          className="mt-2 max-w-xl font-serif text-2xl leading-tight font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
        >
          Creative spaces for ideas that deserve room to grow.
        </h2>
        <p className="mt-3 max-w-xl text-sm leading-relaxed text-zinc-600 sm:text-base dark:text-zinc-400">
          StudioSpace connects creators with inspiring workspaces for
          photography, film, podcasts, and more. Discover studios shared by
          their hosts, compare the details, and find a space that fits your
          project.
        </p>

        <ul className="mt-4 flex flex-col gap-3">
          {benefits.map((benefit) => {
            const Icon = benefit.icon
            return (
              <li key={benefit.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#1b3a2b]/10 text-[#1b3a2b] dark:bg-[#f7f5f0]/10 dark:text-[#f7f5f0]">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span>
                  <span className="block text-sm font-semibold text-zinc-900 dark:text-white">
                    {benefit.title}
                  </span>
                  <span className="mt-0.5 block text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                    {benefit.description}
                  </span>
                </span>
              </li>
            )
          })}
        </ul>

        <Link
          href="/#featured-studios"
          className="mt-4 inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[#1b3a2b] transition-colors hover:text-[#1b3a2b]/75 dark:text-[#d3dfc5] dark:hover:text-white"
        >
          Find your space
          <ArrowRight className="size-4" aria-hidden />
        </Link>
      </div>

      <div className="col-span-full" aria-labelledby="creator-reviews-heading">
        <div className="mb-4 flex flex-col items-start justify-between gap-3 sm:flex-row sm:flex-wrap sm:items-end">
          <div>
            <p className="text-xs font-semibold tracking-[0.18em] text-[#59644d] uppercase dark:text-[#d3dfc5]">
              Creator reviews
            </p>
            <h3
              id="creator-reviews-heading"
              className="mt-1 font-serif text-xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-white"
            >
              Notes from the creative community
            </h3>
          </div>
          <span className="rounded-full bg-[#1b3a2b]/10 px-3 py-1 text-xs font-medium text-[#1b3a2b] dark:bg-white/10 dark:text-[#f7f5f0]">
            Sample reviews
          </span>
        </div>

        <div className="review-marquee my-4 w-full overflow-hidden sm:my-8">
          <div className="review-marquee-track flex w-max">
            {[false, true].map((isDuplicate) => (
              <div
                key={String(isDuplicate)}
                aria-hidden={isDuplicate}
                className={`flex shrink-0 gap-3 pr-3 sm:gap-4 sm:pr-4${isDuplicate ? " review-marquee-copy" : ""}`}
              >
                {reviews.map((review) => (
                  <article
                    key={review.name}
                    className="flex w-[min(86vw,20rem)] shrink-0 flex-col rounded-2xl border border-zinc-900/10 bg-white p-4 shadow-sm sm:w-[21rem] sm:p-5 dark:border-white/10 dark:bg-zinc-900"
                  >
                    <div className="flex items-center gap-1">
                      <span className="sr-only">5 out of 5 stars</span>
                      <span
                        className="flex items-center gap-1 text-amber-500"
                        aria-hidden="true"
                      >
                        {Array.from({ length: 5 }, (_, index) => (
                          <Star
                            key={index}
                            className="size-4 fill-current"
                          />
                        ))}
                      </span>
                    </div>
                    <p className="mt-3 flex-1 text-sm leading-relaxed text-zinc-700 dark:text-zinc-300">
                      &ldquo;{review.quote}&rdquo;
                    </p>
                    <div className="mt-4 flex items-center gap-3 border-t border-zinc-900/10 pt-3 dark:border-white/10">
                      <Avatar size="lg">
                        <AvatarImage
                          src={review.avatar}
                          alt={`${review.name} profile`}
                        />
                        <AvatarFallback>{review.initials}</AvatarFallback>
                      </Avatar>
                      <div>
                        <p className="text-sm font-semibold text-zinc-900 dark:text-white">
                          {review.name}
                        </p>
                        <p className="mt-0.5 text-xs text-zinc-500 dark:text-zinc-400">
                          {review.role}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
