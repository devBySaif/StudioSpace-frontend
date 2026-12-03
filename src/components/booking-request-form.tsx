"use client"

import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { toast } from "@/components/ui/toast"
import type { Studio } from "@/lib/studios"

const fieldClassName =
  "mt-2 h-11 w-full rounded-lg border border-[#eee9e1] bg-[#faf8f4] px-3 text-sm text-[#292820] outline-none focus:border-[#536047] focus:ring-2 focus:ring-[#536047]/15"

export function BookingRequestForm({ studio }: { studio: Studio }) {
  const router = useRouter()
  const [durationHours, setDurationHours] = useState(2)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const date = formData.get("date")
    const startTime = formData.get("startTime")

    if (typeof date !== "string" || typeof startTime !== "string") {
      toast.add({
        type: "error",
        title: "Booking details required",
        description: "Choose a date and start time.",
      })
      setIsSubmitting(false)
      return
    }

    const startsAt = new Date(`${date}T${startTime}:00`)
    if (Number.isNaN(startsAt.getTime()) || startsAt.getTime() <= Date.now()) {
      toast.add({
        type: "error",
        title: "Choose a future date",
        description: "The booking date and time must be in the future.",
      })
      setIsSubmitting(false)
      return
    }

    try {
      const response = await fetch("/api/bookings", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          studioId: studio.id,
          startsAt: startsAt.toISOString(),
          durationHours,
        }),
      })
      const result = (await response.json()) as {
        error?: string
        booking?: { id: string }
      }

      if (!response.ok || !result.booking?.id) {
        toast.add({
          type: "error",
          title: "Booking request failed",
          description: result.error ?? "Unable to submit this booking.",
        })
        return
      }

      toast.add({
        type: "success",
        title: "Booking requested",
        description: "Your booking is now available in My Bookings.",
      })
      router.push("/my-bookings")
      router.refresh()
    } catch {
      toast.add({
        type: "error",
        title: "Booking request failed",
        description: "Could not reach the server. Please try again.",
      })
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_320px]">
      <form
        onSubmit={handleSubmit}
        className="rounded-2xl border border-[#eee9e1] bg-white p-5 sm:p-7"
      >
        <h2 className="font-serif text-2xl font-semibold">Booking details</h2>
        <p className="mt-1 text-sm text-[#69675f]">
          Select when and how long you need the space.
        </p>

        <label className="mt-6 block text-sm font-medium text-[#383a32]">
          Date
          <input
            type="date"
            name="date"
            required
            className={fieldClassName}
          />
        </label>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          <label className="block text-sm font-medium text-[#383a32]">
            Start time
            <select name="startTime" defaultValue="09:00" className={fieldClassName}>
              {Array.from({ length: 16 }, (_, index) => {
                const hour = index + 7
                const value = `${String(hour).padStart(2, "0")}:00`
                const label = new Intl.DateTimeFormat("en-US", {
                  hour: "numeric",
                  minute: "2-digit",
                }).format(new Date(`2000-01-01T${value}:00`))

                return (
                  <option key={value} value={value}>
                    {label}
                  </option>
                )
              })}
            </select>
          </label>

          <label className="block text-sm font-medium text-[#383a32]">
            Duration
            <select
              value={durationHours}
              onChange={(event) => setDurationHours(Number(event.target.value))}
              className={fieldClassName}
            >
              {[1, 2, 4, 6, 8, 12].map((hours) => (
                <option key={hours} value={hours}>
                  {hours} {hours === 1 ? "hour" : "hours"}
                </option>
              ))}
            </select>
          </label>
        </div>

        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-6 inline-flex h-11 w-full items-center justify-center rounded-full bg-[#4d5a40] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#3f4b34] disabled:cursor-wait disabled:opacity-60"
        >
          {isSubmitting ? "Submitting..." : "Request Booking"}
        </button>
      </form>

      <aside className="h-fit rounded-2xl border border-[#eee9e1] bg-white p-5 sm:p-6">
        <p className="text-sm font-medium text-[#69705d]">{studio.category}</p>
        <h2 className="mt-1 font-serif text-2xl font-semibold">
          {studio.title}
        </h2>
        <p className="mt-1 text-sm text-[#69675f]">{studio.location}</p>
        <div className="mt-5 border-t border-[#eee9e1] pt-4">
          <div className="flex justify-between text-sm">
            <span className="text-[#69675f]">
              ${studio.hourlyRate} × {durationHours}{" "}
              {durationHours === 1 ? "hour" : "hours"}
            </span>
            <span className="font-medium">
              ${studio.hourlyRate * durationHours}
            </span>
          </div>
          <div className="mt-4 flex justify-between border-t border-[#eee9e1] pt-4">
            <span className="font-medium">Total</span>
            <span className="font-serif text-xl font-semibold">
              ${studio.hourlyRate * durationHours}
            </span>
          </div>
        </div>
        <p className="mt-4 text-xs leading-relaxed text-[#73736c]">
          Your booking will be confirmed and appear in My Bookings after you
          submit.
        </p>
      </aside>
    </div>
  )
}
