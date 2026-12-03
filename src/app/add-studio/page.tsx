import type { Metadata } from "next"
import { Suspense } from "react"

import { AddStudioForm } from "@/components/add-studio-form"
import { requireUser } from "@/lib/require-user"

export const metadata: Metadata = {
  title: "Add New Studio | StudioSpace",
  description: "List your creative workspace on StudioSpace.",
}

export default function AddStudioPage() {
  return (
    <Suspense
      fallback={
        <main className="mx-auto w-full max-w-2xl px-4 py-10 sm:px-6">
          <p className="text-sm text-zinc-600">Loading studio form...</p>
        </main>
      }
    >
      <AuthenticatedAddStudioPage />
    </Suspense>
  )
}

async function AuthenticatedAddStudioPage() {
  const user = await requireUser("/add-studio")

  return <AddStudioForm hostName={user.name} hostEmail={user.email} />
}
