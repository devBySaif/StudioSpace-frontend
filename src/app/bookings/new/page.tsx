import { Suspense } from "react"

import { ProtectedPageShell } from "@/components/protected-page-shell"
import { requireUser } from "@/lib/require-user"

type BookingSearchParams = PageProps<"/bookings/new">["searchParams"]

export default async function NewBookingPage({
  searchParams,
}: PageProps<"/bookings/new">) {
  return (
    <Suspense
      fallback={
        <ProtectedPageShell
          title="Book a Studio"
          description="Loading your booking..."
        >
          <p className="text-sm text-zinc-600">Please wait.</p>
        </ProtectedPageShell>
      }
    >
      <AuthenticatedNewBookingPage searchParams={searchParams} />
    </Suspense>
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

  return (
    <ProtectedPageShell
      title="Book a Studio"
      description="You’re signed in and can continue with your booking."
    >
      <div className="rounded-xl border border-zinc-200 bg-white p-6">
        {studio && (
          <p className="text-sm text-zinc-600">Selected studio: {studio}</p>
        )}
        <p className="mt-2 text-sm text-zinc-600">
          The booking flow is not connected yet.
        </p>
      </div>
    </ProtectedPageShell>
  )
}
