"use client"

import * as React from "react"
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react"
import { cn } from "cn"

import { Button } from "@/components/ui/button"

const slides = [
  {
    badge: "Photo & Cyclorama Lofts",
    title: (
      <>
        Make room for
        <br />
        your next big idea
      </>
    ),
    description:
      "Rent premium creative spaces for photography, filming, podcasting and more.",
    image:
      "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=2000&q=80",
  },
  {
    badge: "Podcast Studios",
    title: (
      <>
        Sound great,
        <br />
        every single take
      </>
    ),
    description:
      "Acoustically treated rooms with pro gear ready for your next recording session.",
    image:
      "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=2000&q=80",
  },
  {
    badge: "Film & Video Sets",
    title: (
      <>
        Roll camera
        <br />
        on your terms
      </>
    ),
    description:
      "Flexible stage space with lighting grids, green screens, and drive-in access.",
    image:
      "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=2000&q=80",
  },
] as const

export function Banner({ className }: { className?: string }) {
  const [index, setIndex] = React.useState(0)
  const slide = slides[index]

  const prev = () => setIndex((i) => (i - 1 + slides.length) % slides.length)
  const next = () => setIndex((i) => (i + 1) % slides.length)

  return (
    <section
      className={cn(
        "relative isolate w-full overflow-hidden rounded-none bg-zinc-900",
        className
      )}
      aria-roledescription="carousel"
      aria-label="Featured studios"
    >
      <div
        className="absolute inset-0 bg-cover bg-center transition-[background-image] duration-500"
        style={{ backgroundImage: `url(${slide.image})` }}
        aria-hidden
      />
      <div className="absolute inset-0 bg-black/55" aria-hidden />

      <div className="relative flex min-h-[420px] flex-col items-center justify-center px-4 py-14 text-center sm:min-h-[480px] sm:px-6 sm:py-16 md:min-h-[520px] lg:min-h-[560px]">
        <span className="inline-flex max-w-full items-center rounded-full bg-[#f7f5f0] px-3 py-1.5 text-xs font-medium text-zinc-900 shadow-sm sm:px-4 sm:text-sm dark:bg-zinc-100">
          <span className="truncate">{slide.badge}</span>
        </span>

        <h1 className="mt-5 max-w-3xl font-serif text-[2rem] font-semibold leading-[1.1] tracking-tight text-white sm:mt-6 sm:text-4xl md:text-5xl lg:text-6xl">
          {slide.title}
        </h1>

        <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/85 sm:mt-5 sm:text-base md:text-lg">
          {slide.description}
        </p>

        <div className="mt-6 flex w-full flex-col items-stretch justify-center gap-3 sm:mt-8 sm:w-auto sm:flex-row sm:flex-wrap sm:items-center">
          <Button
            render={<a href="/studios" />}
            className="gap-2 rounded-full bg-[#1b3a2b] px-6 py-5 text-sm text-[#f7f5f0] hover:bg-[#1b3a2b]/90 sm:py-6 sm:text-base md:px-7"
            size="lg"
          >
            Explore Studios
            <ArrowRight className="size-4" aria-hidden />
          </Button>
          <Button
            render={<a href="/add-studio" />}
            variant="outline"
            className="rounded-full border-transparent bg-white px-6 py-5 text-sm text-zinc-900 hover:bg-white/90 hover:text-zinc-900 sm:py-6 sm:text-base md:px-7"
            size="lg"
          >
            Host Your Space
          </Button>
        </div>
      </div>

      <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2 sm:bottom-6 sm:gap-3 md:bottom-7">
        <button
          type="button"
          onClick={prev}
          aria-label="Previous slide"
          className="flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25 sm:size-9"
        >
          <ChevronLeft className="size-4 sm:size-4" aria-hidden />
        </button>

        <div
          className="flex items-center gap-1.5 px-1 sm:gap-2"
          role="tablist"
          aria-label="Slides"
        >
          {slides.map((s, i) => (
            <button
              key={s.badge}
              type="button"
              role="tab"
              aria-selected={i === index}
              aria-label={`Go to slide ${i + 1}`}
              onClick={() => setIndex(i)}
              className={cn(
                "h-2 rounded-full transition-all",
                i === index
                  ? "w-5 bg-white sm:w-6"
                  : "w-2 bg-white/45 hover:bg-white/70"
              )}
            />
          ))}
        </div>

        <button
          type="button"
          onClick={next}
          aria-label="Next slide"
          className="flex size-10 items-center justify-center rounded-full bg-white/15 text-white backdrop-blur transition-colors hover:bg-white/25 sm:size-9"
        >
          <ChevronRight className="size-4 sm:size-4" aria-hidden />
        </button>
      </div>
    </section>
  )
}
