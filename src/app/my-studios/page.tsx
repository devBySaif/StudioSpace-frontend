import { Suspense } from "react"

import { ProtectedPageShell } from "@/components/protected-page-shell"
import { LoadingSpinner } from "@/components/loading-spinner"
import { MyStudioListings } from "@/components/my-studio-listings"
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

  return <MyStudioListings studios={studios} />
}
