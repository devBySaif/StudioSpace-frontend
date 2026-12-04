import type { Metadata } from "next"
import { notFound } from "next/navigation"
import { Suspense } from "react"

import { LoadingSpinner } from "@/components/loading-spinner"
import { PrintReceiptButton } from "@/components/print-receipt-button"
import { getBookingForUser } from "@/lib/bookings"
import { requireUser } from "@/lib/require-user"

export const metadata: Metadata = {
  title: "Booking Receipt | StudioSpace",
}

export default function BookingReceiptPage({
  params,
}: PageProps<"/bookings/[id]/receipt">) {
  return (
    <Suspense
      fallback={
        <main className="mx-auto max-w-2xl px-4 py-12">
          <LoadingSpinner label="Loading receipt..." className="min-h-48" />
        </main>
      }
    >
      <BookingReceiptContent params={params} />
    </Suspense>
  )
}

async function BookingReceiptContent({
  params,
}: {
  params: PageProps<"/bookings/[id]/receipt">["params"]
}) {
  const { id } = await params
  const user = await requireUser(`/bookings/${encodeURIComponent(id)}/receipt`)
  const booking = await getBookingForUser(id, user.id)

  if (!booking || booking.status === "cancelled") {
    notFound()
  }

  return (
    <main className="mx-auto max-w-2xl px-4 py-10 sm:px-6 sm:py-14 dark:text-zinc-100">
      <div className="mb-5 flex justify-end">
        <PrintReceiptButton />
      </div>
      <article className="rounded-2xl border border-[#e7e4dc] bg-white p-6 sm:p-10 print:rounded-none print:border-0 print:p-0">
        <div className="flex items-start justify-between gap-4 border-b border-[#e7e4dc] pb-6">
          <div>
            <p className="font-serif text-xl font-semibold text-[#1f2d1a]">
              StudioSpace
            </p>
            <h1 className="mt-4 font-serif text-3xl font-semibold">
              Booking Receipt
            </h1>
          </div>
          <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium capitalize text-emerald-800">
            {booking.status}
          </span>
        </div>

        <dl className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <dt className="text-xs uppercase tracking-wide text-[#73736c]">
              Studio
            </dt>
            <dd className="mt-1 font-medium">{booking.studioTitle}</dd>
            <dd className="mt-1 text-sm text-[#69675f]">
              {booking.location}
            </dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-[#73736c]">
              Guest
            </dt>
            <dd className="mt-1 font-medium">{booking.userName}</dd>
            <dd className="mt-1 text-sm text-[#69675f]">{booking.userEmail}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-[#73736c]">
              Start
            </dt>
            <dd className="mt-1">{new Date(booking.startsAt).toLocaleString()}</dd>
          </div>
          <div>
            <dt className="text-xs uppercase tracking-wide text-[#73736c]">
              Duration
            </dt>
            <dd className="mt-1">
              {booking.durationHours}{" "}
              {booking.durationHours === 1 ? "hour" : "hours"}
            </dd>
          </div>
        </dl>

        <div className="mt-8 border-t border-[#e7e4dc] pt-5">
          <div className="flex justify-between text-sm text-[#69675f]">
            <span>
              ${booking.hourlyRate} × {booking.durationHours} hours
            </span>
            <span>${booking.totalPrice}</span>
          </div>
          <div className="mt-4 flex justify-between border-t border-[#e7e4dc] pt-4 text-lg font-semibold">
            <span>Total</span>
            <span>${booking.totalPrice}</span>
          </div>
        </div>
        <p className="mt-8 text-xs text-[#73736c]">
          Booking reference: {booking.id}
        </p>
      </article>
    </main>
  )
}
