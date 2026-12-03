import { Suspense } from "react"

import { ProtectedPageShell } from "@/components/protected-page-shell"
import { requireUser } from "@/lib/require-user"

export default function MyBookingsPage() {
  return (
    <Suspense
      fallback={
        <ProtectedPageShell
          title="My Bookings"
          description="Loading your bookings..."
        >
          <p className="text-sm text-zinc-600">Please wait.</p>
        </ProtectedPageShell>
      }
    >
      <AuthenticatedMyBookingsPage />
    </Suspense>
  )
}

async function AuthenticatedMyBookingsPage() {
  await requireUser("/my-bookings")

  return (
    <ProtectedPageShell
      title="My Bookings"
      description="Review your upcoming and past studio bookings."
    >
      <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-5 py-12 text-center text-sm text-zinc-600">
        Your bookings will appear here.
      </div>
    </ProtectedPageShell>
  )
}
