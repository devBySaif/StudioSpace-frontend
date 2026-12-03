import { Suspense } from "react"
import Link from "next/link"

import { ProtectedPageShell } from "@/components/protected-page-shell"
import { LoadingSpinner } from "@/components/loading-spinner"
import { StudioCard } from "@/components/studio-card"
import { requireUser } from "@/lib/require-user"
import { getStudios } from "@/lib/studios"

export default function MyStudiosPage() {
  return (
    <ProtectedPageShell
      title="My Studio Listings"
      description="Manage the creative spaces you host on StudioSpace."
    >
      <Suspense
        fallback={
          <LoadingSpinner
            label="Loading your studios..."
            className="min-h-48"
          />
        }
      >
        <AuthenticatedMyStudiosPage />
      </Suspense>
    </ProtectedPageShell>
  )
}

async function AuthenticatedMyStudiosPage() {
  const user = await requireUser("/my-studios")
  const studios = await getStudios({ hostUserId: user.id })

  return studios.length > 0 ? (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {studios.map((studio) => (
        <StudioCard key={studio.id} studio={studio} />
      ))}
    </div>
  ) : (
    <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-5 py-12 text-center">
      <p className="text-sm text-zinc-600">
        You have not published any studios yet.
      </p>
      <Link
        href="/add-studio"
        className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-[#1b3a2b] px-5 text-sm font-medium text-[#f7f5f0] hover:bg-[#1b3a2b]/90"
      >
        Add New Studio
      </Link>
    </div>
  )
}
