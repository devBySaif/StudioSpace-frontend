import type { Metadata } from "next"
import { Suspense } from "react"

import { AddStudioForm } from "@/components/add-studio-form"
import { Footer } from "@/components/footer"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Navbar } from "@/components/navbar"
import { getStudioById } from "@/lib/studios"
import { requireUser } from "@/lib/require-user"
import { notFound } from "next/navigation"

export const metadata: Metadata = {
  title: "Add New Studio | StudioSpace",
  description: "List your creative workspace on StudioSpace.",
}

type AddStudioSearchParams = PageProps<"/add-studio">["searchParams"]

export default function AddStudioPage({
  searchParams,
}: PageProps<"/add-studio">) {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f4] text-[#24251f] dark:bg-zinc-950 dark:text-zinc-100">
      <Navbar />
      <Suspense
        fallback={
          <main className="mx-auto w-full max-w-2xl flex-1 px-4 py-10 sm:px-6">
            <LoadingSpinner
              label="Loading studio form..."
              className="min-h-[40vh]"
            />
          </main>
        }
      >
        <AuthenticatedAddStudioPage searchParams={searchParams} />
      </Suspense>
      <Footer className="mt-0" />
    </div>
  )
}

async function AuthenticatedAddStudioPage({
  searchParams,
}: {
  searchParams: AddStudioSearchParams
}) {
  const search = await searchParams
  const studioId = Array.isArray(search.id) ? search.id[0] : search.id
  const user = await requireUser(
    studioId ? `/add-studio?id=${encodeURIComponent(studioId)}` : "/add-studio",
  )

  if (!studioId) {
    return <AddStudioForm hostName={user.name} hostEmail={user.email} />
  }

  const studio = await getStudioById(studioId)
  if (!studio || studio.hostUserId !== user.id) {
    notFound()
  }

  return (
    <AddStudioForm
      key={studio.id}
      hostName={user.name}
      hostEmail={user.email}
      studio={studio}
    />
  )
}
