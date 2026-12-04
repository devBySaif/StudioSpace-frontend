import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"
import Link from "next/link"
import { ArrowLeft, MapPin, Users } from "lucide-react"

import { Footer } from "@/components/footer"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Navbar } from "@/components/navbar"
import { getStudioById } from "@/lib/studios"

export const metadata: Metadata = {
  title: "Studio Details | StudioSpace",
}

export default function StudioDetailPage({
  params,
}: PageProps<"/studios/[id]">) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f4] text-[#24251f] dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />
      <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-6 sm:px-6 sm:py-8">
        <Suspense
          fallback={
            <LoadingSpinner
              label="Loading studio details..."
              className="min-h-[60vh]"
            />
          }
        >
          <StudioDetailContent params={params} />
        </Suspense>
      </main>
      <Footer className="mt-0" />
    </div>
  )
}

async function StudioDetailContent({
  params,
}: {
  params: PageProps<"/studios/[id]">["params"]
}) {
  const { id } = await params
  const studio = await getStudioById(id)

  if (!studio) {
    notFound()
  }

  return (
    <>
        <nav aria-label="Breadcrumb" className="mb-5 text-sm text-[#73736c]">
          <Link href="/" className="hover:underline">
            Home
          </Link>
          <span className="px-2">›</span>
          <Link href="/studios" className="hover:underline">
            Studios
          </Link>
          <span className="px-2">›</span>
          <span className="text-[#34352f]">{studio.title}</span>
        </nav>

        <div className="grid items-start gap-5 lg:grid-cols-[minmax(0,1.5fr)_minmax(300px,0.8fr)]">
          <section className="overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-black/5">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={studio.imageUrl}
              alt={studio.title}
              className="h-[280px] w-full object-cover sm:h-[420px]"
            />
          </section>

          <aside className="rounded-2xl border border-[#eee9e1] bg-white p-5 shadow-sm sm:p-6">
            <p className="text-sm font-medium text-[#69705d]">
              {studio.category}
            </p>
            <h1 className="mt-2 font-serif text-2xl font-semibold tracking-tight sm:text-3xl">
              Book This Studio
            </h1>
            <p className="mt-2 text-sm text-[#69675f]">
              {studio.title}
            </p>
            <div className="mt-5 flex items-end justify-between border-t border-[#eee9e1] pt-4">
              <span className="text-sm text-[#69675f]">Hourly rate</span>
              <span className="font-serif text-2xl font-semibold">
                ${studio.hourlyRate}
                <span className="ml-1 text-sm font-normal text-[#69675f]">
                  / hr
                </span>
              </span>
            </div>
            <div className="mt-3 flex justify-between text-sm">
              <span className="text-[#69675f]">Security deposit</span>
              <span className="font-medium">${studio.securityDeposit}</span>
            </div>
            <Link
              href={`/bookings/new?studio=${encodeURIComponent(studio.id)}`}
              className="mt-5 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#4d5a40] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#3f4b34]"
            >
              Book Now
            </Link>
            <p className="mt-3 text-center text-xs text-[#73736c]">
              Sign in is required to continue with a booking.
            </p>
          </aside>
        </div>

        <section className="mt-6 grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div>
            <div className="flex flex-wrap items-start justify-between gap-4">
              <div>
                <span className="inline-flex rounded-full bg-[#ecefe8] px-3 py-1 text-xs font-medium text-[#4d5a40]">
                  {studio.category}
                </span>
                <h2 className="mt-3 font-serif text-3xl font-semibold tracking-tight sm:text-4xl">
                  {studio.title}
                </h2>
                <p className="mt-2 flex items-center gap-1.5 text-sm text-[#69675f]">
                  <MapPin className="size-4" aria-hidden />
                  {studio.location}
                </p>
              </div>
              <Link
                href="/studios"
                className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4d5a40] hover:underline"
              >
                <ArrowLeft className="size-4" aria-hidden />
                All studios
              </Link>
            </div>

            <div className="mt-6 rounded-2xl border border-[#eee9e1] bg-white p-5 sm:p-6">
              <h3 className="font-serif text-xl font-semibold">
                About this studio
              </h3>
              <p className="mt-3 whitespace-pre-wrap text-sm leading-relaxed text-[#5f6058]">
                {studio.overview || "The host has not added a description yet."}
              </p>
              <div className="mt-5 grid gap-4 border-t border-[#eee9e1] pt-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#77776f]">
                    Capacity
                  </p>
                  <p className="mt-1 flex items-center gap-2 text-sm font-medium">
                    <Users className="size-4 text-[#69705d]" aria-hidden />
                    Up to {studio.capacity} people
                  </p>
                </div>
                <div>
                  <p className="text-xs uppercase tracking-wide text-[#77776f]">
                    Security deposit
                  </p>
                  <p className="mt-1 text-sm font-medium">
                    ${studio.securityDeposit}
                  </p>
                </div>
              </div>
            </div>

            {studio.amenities.length > 0 && (
              <div className="mt-5 rounded-2xl border border-[#eee9e1] bg-white p-5 sm:p-6">
                <h3 className="font-serif text-xl font-semibold">Amenities</h3>
                <ul className="mt-3 grid gap-2 text-sm text-[#5f6058] sm:grid-cols-2">
                  {studio.amenities.map((amenity) => (
                    <li key={amenity} className="rounded-lg bg-[#f7f5f0] px-3 py-2">
                      {amenity}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          <aside className="h-fit rounded-2xl border border-[#eee9e1] bg-white p-5 sm:p-6">
            <h3 className="font-serif text-xl font-semibold">Hosted by</h3>
            <p className="mt-3 font-medium">{studio.hostName}</p>
            <p className="mt-1 text-sm text-[#69675f]">Studio host</p>
          </aside>
        </section>
    </>
  )
}
