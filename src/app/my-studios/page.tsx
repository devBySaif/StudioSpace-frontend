import { Suspense } from "react"
import Link from "next/link"

import { ProtectedPageShell } from "@/components/protected-page-shell"
import { requireUser } from "@/lib/require-user"

export default function MyStudiosPage() {
  return (
    <Suspense
      fallback={
        <ProtectedPageShell
          title="My Studio Listings"
          description="Loading your studio listings..."
        >
          <p className="text-sm text-zinc-600">Please wait.</p>
        </ProtectedPageShell>
      }
    >
      <AuthenticatedMyStudiosPage />
    </Suspense>
  )
}

async function AuthenticatedMyStudiosPage() {
  await requireUser("/my-studios")

  return (
    <ProtectedPageShell
      title="My Studio Listings"
      description="Manage the creative spaces you host on StudioSpace."
    >
      <div className="rounded-xl border border-dashed border-zinc-300 bg-white px-5 py-12 text-center">
        <p className="text-sm text-zinc-600">
          Your studio listings will appear here.
        </p>
        <Link
          href="/add-studio"
          className="mt-4 inline-flex h-10 items-center justify-center rounded-full bg-[#1b3a2b] px-5 text-sm font-medium text-[#f7f5f0] hover:bg-[#1b3a2b]/90"
        >
          Add New Studio
        </Link>
      </div>
    </ProtectedPageShell>
  )
}
