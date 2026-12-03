import { Suspense } from "react"

import { LoadingSpinner } from "@/components/loading-spinner"
import { MyBookingsList } from "@/components/my-bookings-list"
import { ProtectedPageShell } from "@/components/protected-page-shell"
import { getBookingsForUser } from "@/lib/bookings"
import { requireUser } from "@/lib/require-user"

export default function MyBookingsPage() {
  return (
    <ProtectedPageShell
      title="My Bookings"
      description="Review your upcoming and past studio bookings."
    >
      <Suspense
        fallback={
          <LoadingSpinner label="Loading your bookings..." className="min-h-48" />
        }
      >
        <AuthenticatedMyBookingsPage />
      </Suspense>
    </ProtectedPageShell>
  )
}

async function AuthenticatedMyBookingsPage() {
  const user = await requireUser("/my-bookings")
  const bookings = await getBookingsForUser(user.id)

  return <MyBookingsList bookings={bookings} />
}
