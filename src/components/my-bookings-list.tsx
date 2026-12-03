"use client"

import { ArrowRight, CalendarDays, Clock3, MapPin } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useMemo, useState } from "react"

import { toast } from "@/components/ui/toast"
import type { Booking, BookingStatus } from "@/lib/bookings"

const statusStyles: Record<BookingStatus, string> = {
  confirmed: "bg-emerald-100 text-emerald-800",
  pending: "bg-amber-100 text-amber-800",
  completed: "bg-zinc-100 text-zinc-700",
  cancelled: "bg-red-100 text-red-800",
}

function formatBookingDate(value: string) {
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "numeric",
    minute: "2-digit",
  }).format(new Date(value))
}

export function MyBookingsList({ bookings }: { bookings: Booking[] }) {
  const router = useRouter()
  const [cancellingId, setCancellingId] = useState<string | null>(null)
  const [cancelledBookingIds, setCancelledBookingIds] = useState<string[]>([])

  const sortedBookings = useMemo(
    () =>
      [...bookings].sort((left, right) => {
        const order: Record<BookingStatus, number> = {
          pending: 0,
          confirmed: 0,
          completed: 1,
          cancelled: 2,
        }
        const statusDifference = order[left.status] - order[right.status]
        if (statusDifference !== 0) return statusDifference
        if (left.status === "completed" || left.status === "cancelled") {
          return right.startsAt.localeCompare(left.startsAt)
        }
        return left.startsAt.localeCompare(right.startsAt)
      }),
    [bookings],
  )

  async function cancelBooking(booking: Booking) {
    if (!window.confirm(`Cancel your booking for ${booking.studioTitle}?`)) {
      return
    }

    setCancellingId(booking.id)
    try {
      const response = await fetch(
        `/api/bookings/${encodeURIComponent(booking.id)}/cancel`,
        { method: "PATCH" },
      )
      const result = (await response.json()) as { error?: string }
      if (!response.ok) {
        toast.add({
          type: "error",
          title: "Booking cancellation failed",
          description: result.error ?? "Unable to cancel this booking.",
        })
        return
      }

      toast.add({
        type: "success",
        title: "Booking cancelled",
        description: `Your booking for ${booking.studioTitle} has been cancelled.`,
      })
      setCancelledBookingIds((ids) => [...ids, booking.id])
      router.refresh()
    } catch {
      toast.add({
        type: "error",
        title: "Booking cancellation failed",
        description: "Could not reach the server. Please try again.",
      })
    } finally {
      setCancellingId(null)
    }
  }

  const visibleBookings = sortedBookings.filter(
    (booking) => !cancelledBookingIds.includes(booking.id),
  )

  if (visibleBookings.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-5 py-14 text-center">
        <CalendarDays className="mx-auto size-8 text-[#69705d]" aria-hidden />
        <p className="mt-3 font-medium text-[#24251f]">
          You do not have any bookings yet.
        </p>
        <p className="mt-1 text-sm text-[#73736c]">
          Explore studios to find a space for your next project.
        </p>
        <Link
          href="/studios"
          className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-[#1b3a2b] px-5 text-sm font-medium text-[#f7f5f0] hover:bg-[#1b3a2b]/90"
        >
          Explore Studios
        </Link>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {visibleBookings.map((booking) => (
        <article
          key={booking.id}
          className="flex flex-col gap-4 rounded-xl border border-[#eee9e1] bg-white p-4 shadow-sm sm:flex-row sm:items-center"
        >
          <Link
            href={`/studios/${encodeURIComponent(booking.studioId)}`}
            className="flex min-w-0 flex-1 items-center gap-3"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={booking.imageUrl}
              alt=""
              className="size-16 shrink-0 rounded-lg object-cover sm:size-20"
            />
            <span className="min-w-0">
              <span className="flex flex-wrap items-center gap-2">
                <span className="truncate font-medium text-[#24251f]">
                  {booking.studioTitle}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-xs font-medium capitalize ${statusStyles[booking.status]}`}
                >
                  {booking.status}
                </span>
              </span>
              <span className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#73736c]">
                <span className="inline-flex items-center gap-1">
                  <CalendarDays className="size-3.5" aria-hidden />
                  {formatBookingDate(booking.startsAt)}
                </span>
                <span className="inline-flex items-center gap-1">
                  <Clock3 className="size-3.5" aria-hidden />
                  {booking.durationHours}{" "}
                  {booking.durationHours === 1 ? "hour" : "hours"}
                </span>
                <span className="inline-flex items-center gap-1">
                  <MapPin className="size-3.5" aria-hidden />
                  {booking.location}
                </span>
              </span>
            </span>
          </Link>

          <div className="flex items-center justify-between gap-3 border-t border-[#eee9e1] pt-3 sm:flex-col sm:items-end sm:border-0 sm:pt-0">
            <span className="font-semibold text-[#24251f]">
              ${booking.totalPrice}
            </span>
            <div className="flex flex-wrap justify-end gap-2">
              {(booking.status === "pending" ||
                booking.status === "confirmed") && (
                <button
                  type="button"
                  disabled={cancellingId === booking.id}
                  onClick={() => cancelBooking(booking)}
                  className="inline-flex h-9 items-center justify-center rounded-full bg-red-100 px-4 text-xs font-medium text-red-800 transition-colors hover:bg-red-200 disabled:opacity-50"
                >
                  {cancellingId === booking.id
                    ? "Cancelling..."
                    : "Cancel Booking"}
                </button>
              )}
              {booking.status === "confirmed" && (
                <Link
                  href={`/bookings/${encodeURIComponent(booking.id)}/receipt`}
                  className="inline-flex h-9 items-center justify-center rounded-full bg-[#4d5a40] px-4 text-xs font-medium text-white transition-colors hover:bg-[#3f4b34]"
                >
                  PDF Receipt
                </Link>
              )}
              {(booking.status === "completed" ||
                booking.status === "cancelled") && (
                <Link
                  href={`/studios/${encodeURIComponent(booking.studioId)}`}
                  className="inline-flex h-9 items-center gap-1.5 rounded-full border border-[#e7e4dc] px-4 text-xs font-medium text-[#41443a] hover:bg-[#f2efe8]"
                >
                  Book Again
                  <ArrowRight className="size-3.5" aria-hidden />
                </Link>
              )}
            </div>
          </div>
        </article>
      ))}
    </div>
  )
}
