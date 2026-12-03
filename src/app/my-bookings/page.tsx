import { Suspense } from "react"

import { LoadingSpinner } from "@/components/loading-spinner"
import { ProtectedPageShell } from "@/components/protected-page-shell"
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
  await requireUser("/my-bookings")

  return (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-5 py-12 text-center text-sm text-zinc-600">
      Your bookings will appear here.
    </div>
  )
}
