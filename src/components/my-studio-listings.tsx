"use client"

import { Pencil, Plus, Trash2 } from "lucide-react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState } from "react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog"
import { toast } from "@/components/ui/toast"
import type { Studio } from "@/lib/studios"

export function MyStudioListings({ studios }: { studios: Studio[] }) {
  const router = useRouter()
  const [deletingId, setDeletingId] = useState<string | null>(null)
  const [studioToDelete, setStudioToDelete] = useState<Studio | null>(null)

  async function deleteStudio(studio: Studio) {
    setDeletingId(studio.id)
    try {
      const response = await fetch(`/api/studios/${encodeURIComponent(studio.id)}`, {
        method: "DELETE",
      })
      const result = (await response.json()) as { error?: string }

      if (!response.ok) {
        toast.add({
          type: "error",
          title: "Studio delete failed",
          description: result.error ?? "Unable to delete this studio.",
        })
        return
      }

      toast.add({
        type: "success",
        title: "Studio deleted",
        description: `"${studio.title}" has been removed.`,
      })
      setStudioToDelete(null)
      router.refresh()
    } catch {
      toast.add({
        type: "error",
        title: "Studio delete failed",
        description: "Could not reach the server. Please try again.",
      })
    } finally {
      setDeletingId(null)
    }
  }

  return (
    <div>
      <div className="mb-4 flex justify-end">
        <Link
          href="/add-studio"
          className="inline-flex h-10 items-center gap-2 rounded-full bg-[#4d5a40] px-4 text-sm font-medium text-white transition-colors hover:bg-[#3f4b34]"
        >
          <Plus className="size-4" aria-hidden />
          Add New Studio
        </Link>
      </div>

      {studios.length === 0 ? (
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
      ) : (
        <>
          <div className="hidden overflow-hidden rounded-xl border border-[#eee9e1] bg-white sm:block">
            <table className="w-full border-collapse text-left">
              <thead className="bg-[#f2efe8] text-xs font-medium text-[#5f6058]">
                <tr>
                  <th scope="col" className="px-4 py-3">
                    Studio
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Category
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Hourly Rate
                  </th>
                  <th scope="col" className="px-4 py-3">
                    Capacity
                  </th>
                  <th scope="col" className="px-4 py-3 text-right">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#eee9e1]">
                {studios.map((studio) => (
                  <tr key={studio.id} className="text-sm">
                    <td className="px-4 py-3">
                      <Link
                        href={`/studios/${studio.id}`}
                        className="flex min-w-48 items-center gap-3"
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={studio.imageUrl}
                          alt=""
                          className="size-12 rounded-lg object-cover"
                        />
                        <span className="min-w-0">
                          <span className="block truncate font-medium text-[#24251f]">
                            {studio.title}
                          </span>
                          <span className="block truncate text-xs text-[#73736c]">
                            {studio.location}
                          </span>
                        </span>
                      </Link>
                    </td>
                    <td className="px-4 py-3">
                      <span className="rounded-full bg-[#f2efe8] px-2.5 py-1 text-xs">
                        {studio.category}
                      </span>
                    </td>
                    <td className="px-4 py-3 font-medium">
                      ${studio.hourlyRate} / hr
                    </td>
                    <td className="px-4 py-3">{studio.capacity} people</td>
                    <td className="px-4 py-3">
                      <StudioActions
                        studio={studio}
                        isDeleting={deletingId === studio.id}
                        onDelete={deleteStudio}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="space-y-3 sm:hidden">
            {studios.map((studio) => (
              <article
                key={studio.id}
                className="rounded-xl border border-[#eee9e1] bg-white p-3"
              >
                <div className="flex items-center gap-3">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={studio.imageUrl}
                    alt=""
                    className="size-16 shrink-0 rounded-lg object-cover"
                  />
                  <div className="min-w-0 flex-1">
                    <Link
                      href={`/studios/${studio.id}`}
                      className="block truncate font-medium text-[#24251f]"
                    >
                      {studio.title}
                    </Link>
                    <p className="truncate text-xs text-[#73736c]">
                      {studio.location}
                    </p>
                    <p className="mt-1 text-xs text-[#5f6058]">
                      {studio.category} · ${studio.hourlyRate} / hr ·{" "}
                      {studio.capacity} people
                    </p>
                  </div>
                </div>
                <div className="mt-3 flex justify-end border-t border-[#eee9e1] pt-3">
                  <StudioActions
                    studio={studio}
                    isDeleting={deletingId === studio.id}
                    onDelete={deleteStudio}
                  />
                </div>
              </article>
            ))}
          </div>
        </>
      )}

      <AlertDialog
        open={studioToDelete !== null}
        onOpenChange={(open) => {
          if (!open && deletingId === null) setStudioToDelete(null)
        }}
      >
        <AlertDialogContent className="gap-0 overflow-hidden rounded-3xl p-0 sm:max-w-xl">
          <AlertDialogHeader className="place-items-start p-6 text-left">
            <AlertDialogTitle className="text-xl">
              Delete this studio?
            </AlertDialogTitle>
            <AlertDialogDescription>
              {studioToDelete
                ? `"${studioToDelete.title}" will be permanently removed. This action cannot be undone.`
                : "This studio will be permanently removed."}
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter className="-mx-0 -mb-0 rounded-none px-6 py-4">
            <AlertDialogCancel
              disabled={deletingId !== null}
              className="h-11 rounded-xl px-5"
            >
              Cancel
            </AlertDialogCancel>
            <AlertDialogAction
              type="button"
              disabled={!studioToDelete || deletingId !== null}
              onClick={() => {
                if (studioToDelete) void deleteStudio(studioToDelete)
              }}
              className="h-11 rounded-xl bg-red-600 px-5 text-white hover:bg-red-700"
            >
              {deletingId !== null ? "Deleting..." : "Delete"}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  )
}

function StudioActions({
  studio,
  isDeleting,
  onDelete,
}: {
  studio: Studio
  isDeleting: boolean
  onDelete: (studio: Studio) => void
}) {
  return (
    <div className="flex items-center justify-end gap-2">
      <Link
        href={`/add-studio?id=${encodeURIComponent(studio.id)}`}
        aria-label={`Edit ${studio.title}`}
        title="Edit studio"
        className="inline-flex size-9 items-center justify-center rounded-full border border-[#e7e4dc] text-[#41443a] transition-colors hover:bg-[#f2efe8]"
      >
        <Pencil className="size-4" aria-hidden />
      </Link>
      <button
        type="button"
        aria-label={`Delete ${studio.title}`}
        title="Delete studio"
        disabled={isDeleting}
        onClick={() => onDelete(studio)}
        className="inline-flex size-9 items-center justify-center rounded-full bg-red-50 text-red-700 transition-colors hover:bg-red-100 disabled:opacity-50"
      >
        <Trash2 className="size-4" aria-hidden />
      </button>
    </div>
  )
}
