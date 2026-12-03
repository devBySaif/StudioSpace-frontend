import Image from "next/image"
import { ArrowRight, CalendarCheck2, Search, Sparkles } from "lucide-react"
import Link from "next/link"
import { cn } from "cn"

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

export function AboutUs({ className }: { className?: string }) {
  return (
    <section
      id="about"
      className={cn(
        "grid scroll-mt-20 gap-4 py-4 sm:gap-5 sm:py-6 lg:grid-cols-2",
        className
      )}
      aria-labelledby="about-heading"
    >
      <div className="relative min-h-[240px] overflow-hidden rounded-[20px] bg-zinc-900 sm:min-h-[320px] sm:rounded-[24px] lg:min-h-[380px]">
        <Image
          src="/about-recording-studio.png"
          alt="Warmly lit music recording studio with a mixing console"
          fill
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center rounded-[20px] border border-zinc-900/5 bg-[#f7f5f0] px-5 py-6 sm:rounded-[24px] sm:px-8 sm:py-7 dark:border-white/10 dark:bg-zinc-950">
        <p className="text-xs font-semibold tracking-[0.18em] text-[#59644d] uppercase dark:text-[#d3dfc5]">
          About StudioSpace
        </p>
        <h2
          id="about-heading"
          className="mt-2 max-w-xl font-serif text-3xl leading-tight font-semibold tracking-tight text-zinc-900 sm:text-4xl dark:text-white"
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
    </section>
  )
}
