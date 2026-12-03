import { ArrowRight, BadgeCheck, Headphones, ShieldCheck } from "lucide-react"
import { cn } from "cn"

const guarantees = [
  {
    title: "Verified Studio Owners & Liability Coverage",
    icon: BadgeCheck,
  },
  {
    title: "24/7 Dedicated Support",
    icon: Headphones,
  },
  {
    title: "100% Secure Payment System",
    icon: ShieldCheck,
  },
] as const

export function Guarantee({ className }: { className?: string }) {
  return (
    <section
      id="about"
      className={cn(
        "grid grid-cols-1 gap-4 py-6 sm:gap-5 sm:py-8 lg:grid-cols-2 lg:gap-6",
        className
      )}
      aria-labelledby="guarantee-heading"
    >
      <div className="relative min-h-[240px] overflow-hidden rounded-[20px] bg-zinc-900 sm:min-h-[300px] sm:rounded-[24px] lg:min-h-[360px] lg:rounded-[28px]">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1400&q=80"
          alt="Film production crew on a professional sound stage"
          className="absolute inset-0 size-full object-cover"
          loading="lazy"
        />
        <div className="absolute inset-0 bg-black/20" aria-hidden />
      </div>

      <div className="flex flex-col justify-center rounded-[20px] border border-zinc-900/5 bg-[#f7f5f0] px-5 py-8 sm:rounded-[24px] sm:px-8 sm:py-10 lg:rounded-[28px] dark:border-white/10 dark:bg-zinc-950">
        <h2
          id="guarantee-heading"
          className="max-w-md font-serif text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl dark:text-white"
        >
          Your Creative Journey, Our Guarantee
        </h2>

        <ul className="mt-6 flex flex-col gap-4">
          {guarantees.map((item) => {
            const Icon = item.icon
            return (
              <li key={item.title} className="flex items-start gap-3">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-[#1b3a2b]/10 text-[#1b3a2b] dark:bg-[#f7f5f0]/10 dark:text-[#f7f5f0]">
                  <Icon className="size-4" aria-hidden />
                </span>
                <span className="text-sm leading-snug font-medium text-zinc-800 sm:text-base dark:text-zinc-200">
                  {item.title}
                </span>
              </li>
            )
          })}
        </ul>

        <a
          href="#"
          className="mt-7 inline-flex w-fit items-center gap-1.5 text-sm font-medium text-zinc-700 transition-colors hover:text-zinc-950 dark:text-zinc-300 dark:hover:text-white"
        >
          Learn More
          <ArrowRight className="size-4" aria-hidden />
        </a>
      </div>
    </section>
  )
}
