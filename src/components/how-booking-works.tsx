import {
  CalendarDays,
  CreditCard,
  Search,
  Video,
} from "lucide-react"
import { cn } from "cn"

const steps = [
  {
    title: "Discover Spaces",
    description: "Filter by light, acoustics, and gear.",
    icon: Search,
  },
  {
    title: "Select Your Dates",
    description: "Pick your slot and see instant availability.",
    icon: CalendarDays,
  },
  {
    title: "Book Instantly",
    description: "Transparent pricing, no hidden fees.",
    icon: CreditCard,
  },
  {
    title: "Create & Produce",
    description: "Show up and make something great.",
    icon: Video,
  },
] as const

export function HowBookingWorks({ className }: { className?: string }) {
  return (
    <section
      id="how-it-works"
      className={cn("scroll-mt-20 px-1 py-6 sm:py-8", className)}
      aria-labelledby="booking-heading"
    >
      <h2
        id="booking-heading"
        className="mb-6 font-serif text-2xl font-semibold tracking-tight text-zinc-900 sm:mb-8 sm:text-3xl dark:text-white"
      >
        How Booking Works
      </h2>

      <ol className="grid grid-cols-1 gap-6 sm:grid-cols-2 sm:gap-8 lg:grid-cols-4 lg:gap-6">
        {steps.map((step, index) => {
          const Icon = step.icon
          return (
            <li key={step.title} className="flex flex-col items-center text-center">
              <span className="flex size-12 items-center justify-center rounded-full bg-[#1b3a2b] text-[#f7f5f0] sm:size-14 dark:bg-[#f7f5f0] dark:text-[#1b3a2b]">
                <Icon className="size-5 sm:size-6" aria-hidden />
              </span>
              <span className="mt-3 text-xs font-medium tracking-wide text-zinc-500 uppercase dark:text-zinc-400">
                {index + 1}
              </span>
              <h3 className="mt-1.5 font-serif text-lg font-semibold text-zinc-900 dark:text-white">
                {step.title}
              </h3>
              <p className="mt-1.5 max-w-[16rem] text-sm leading-relaxed text-zinc-600 dark:text-zinc-400">
                {step.description}
              </p>
            </li>
          )
        })}
      </ol>
    </section>
  )
}
