import { Suspense } from "react"
import { notFound } from "next/navigation"

import { BookingRequestForm } from "@/components/booking-request-form"
import { LoadingSpinner } from "@/components/loading-spinner"
import { ProtectedPageShell } from "@/components/protected-page-shell"
import { requireUser } from "@/lib/require-user"
import { getStudioById } from "@/lib/studios"

type BookingSearchParams = PageProps<"/bookings/new">["searchParams"]

export default async function NewBookingPage({
  searchParams,
}: PageProps<"/bookings/new">) {
  return (
    <ProtectedPageShell
      title="Book a Studio"
      description="You’re signed in and can continue with your booking."
    >
      <Suspense
        fallback={
          <LoadingSpinner label="Loading your booking..." className="min-h-48" />
        }
      >
        <AuthenticatedNewBookingPage searchParams={searchParams} />
      </Suspense>
    </ProtectedPageShell>
  )
}

async function AuthenticatedNewBookingPage({
  searchParams,
}: {
  searchParams: BookingSearchParams
}) {
  const search = await searchParams
  const studio = Array.isArray(search.studio) ? search.studio[0] : search.studio
  const callbackURL = studio
    ? `/bookings/new?studio=${encodeURIComponent(studio)}`
    : "/bookings/new"

  await requireUser(callbackURL)

  if (!studio) {
    notFound()
  }

  const studioDetails = await getStudioById(studio)
  if (!studioDetails) {
    notFound()
  }

  return <BookingRequestForm studio={studioDetails} />
}
