import type { Metadata } from "next"
import { Suspense } from "react"

import { AddStudioForm } from "@/components/add-studio-form"
import { Footer } from "@/components/footer"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Navbar } from "@/components/navbar"
import { requireUser } from "@/lib/require-user"

export const metadata: Metadata = {
  title: "Add New Studio | StudioSpace",
  description: "List your creative workspace on StudioSpace.",
}

export default function AddStudioPage() {
  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f4] text-[#24251f]">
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
        <AuthenticatedAddStudioPage />
      </Suspense>
      <Footer className="mt-0" />
    </div>
  )
}

async function AuthenticatedAddStudioPage() {
  const user = await requireUser("/add-studio")

  return <AddStudioForm hostName={user.name} hostEmail={user.email} />
}
