import type { Metadata } from "next"

import { AddStudioForm } from "@/components/add-studio-form"

export const metadata: Metadata = {
  title: "Add New Studio | StudioSpace",
  description: "List your creative workspace on StudioSpace.",
}

export default function AddStudioPage() {
  return <AddStudioForm />
}
