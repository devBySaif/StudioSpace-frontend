"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { useState, type FormEvent } from "react"

import { STUDIO_CATEGORIES } from "@/lib/studio-categories"
import type { Studio } from "@/lib/studios"

const fieldClassName =
  "h-10 w-full rounded-lg border border-[#eee9e1] bg-[#faf8f4] px-3 text-sm text-[#292820] outline-none transition focus:border-[#536047] focus:ring-2 focus:ring-[#536047]/15 placeholder:text-[#99958e]"

type AddStudioFormProps = {
  hostName: string
  hostEmail: string
  studio?: Studio
}

export function AddStudioForm({
  hostName,
  hostEmail,
  studio,
}: AddStudioFormProps) {
  const router = useRouter()
  const [notice, setNotice] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isEditing = Boolean(studio)

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("")
    setIsSubmitting(true)

    const formData = new FormData(event.currentTarget)
    const payload = {
      title: formData.get("title"),
      category: formData.get("category"),
      location: formData.get("location"),
      hourlyRate: formData.get("hourlyRate"),
      securityDeposit: formData.get("securityDeposit"),
      capacity: formData.get("capacity"),
      imageUrl: formData.get("imageUrl"),
      amenities: formData.getAll("amenities"),
      overview: formData.get("overview"),
    }

    try {
      const response = await fetch(
        studio ? `/api/studios/${encodeURIComponent(studio.id)}` : "/api/studios",
        {
        method: studio ? "PATCH" : "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
        },
      )
      const result = (await response.json()) as {
        error?: string
        studio?: { id: string }
        success?: boolean
      }

      if (
        !response.ok ||
        (studio ? !result.success : !result.studio?.id)
      ) {
        setNotice(
          result.error ??
            (studio ? "Unable to update this studio." : "Unable to publish this studio."),
        )
        return
      }

      router.push(
        studio ? "/my-studios" : `/studios/${result.studio?.id}`,
      )
      router.refresh()
    } catch {
      setNotice("Could not reach the server. Please try again.")
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
      <main className="mx-auto w-full max-w-2xl flex-1 px-4 pb-10 pt-8 sm:px-6 sm:pt-10">
        <div className="mb-6">
          <h1 className="font-serif text-3xl font-semibold leading-tight tracking-tight text-[#151a15] sm:text-4xl">
            {isEditing ? "Edit Studio" : "Add New Studio"}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[#69675f] sm:text-base">
            List your creative workspace with transparent hourly pricing and specs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-xl border border-[#eee9e1] bg-white p-5 shadow-[0_1px_2px_rgba(35,31,24,0.02)] sm:p-7"
        >
          <div className="space-y-5">
            <label className="block text-sm font-medium text-[#383a32]">
              Studio Title
              <input
                name="title"
                required
                defaultValue={studio?.title ?? ""}
                placeholder="e.g. The Lumina Studio"
                className={`${fieldClassName} mt-2`}
              />
            </label>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#383a32]">
                Category
                <select
                  name="category"
                  defaultValue={studio?.category ?? "Photo Studio"}
                  className={`${fieldClassName} mt-2`}
                >
                  {STUDIO_CATEGORIES.map((category) => (
                    <option key={category}>{category}</option>
                  ))}
                </select>
              </label>
              <label className="block text-sm font-medium text-[#383a32]">
                Location / Address
                <input
                  name="location"
                  required
                  defaultValue={studio?.location ?? ""}
                  placeholder="New York, NY"
                  className={`${fieldClassName} mt-2`}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#383a32]">
                Hourly Rate ($)
                <input
                  name="hourlyRate"
                  type="number"
                  min="1"
                  defaultValue={studio?.hourlyRate ?? 80}
                  required
                  className={`${fieldClassName} mt-2`}
                />
              </label>
              <label className="block text-sm font-medium text-[#383a32]">
                Security Deposit ($)
                <input
                  name="securityDeposit"
                  type="number"
                  min="0"
                  defaultValue={studio?.securityDeposit ?? 150}
                  required
                  className={`${fieldClassName} mt-2`}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-sm font-medium text-[#383a32]">
                Max Capacity
                <input
                  name="capacity"
                  type="number"
                  min="1"
                  defaultValue={studio?.capacity ?? 15}
                  required
                  className={`${fieldClassName} mt-2`}
                />
              </label>
              <label className="block text-sm font-medium text-[#383a32]">
                Image URL (imgbb)
                <input
                  name="imageUrl"
                  type="url"
                  defaultValue={studio?.imageUrl ?? ""}
                  placeholder="https://i.ibb.co/..."
                  className={`${fieldClassName} mt-2`}
                />
              </label>
            </div>

            <fieldset>
              <legend className="mb-2 text-sm font-medium text-[#383a32]">
                Amenities
              </legend>
              <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                {["Cyclorama Wall", "Photo Lights", "Wi-Fi & Lounge"].map(
                  (amenity, index) => (
                    <label
                      key={amenity}
                      className="flex min-h-10 items-center gap-2 rounded-lg border border-[#eee9e1] px-3 text-sm text-[#41423c]"
                    >
                      <input
                        type="checkbox"
                        name="amenities"
                        value={amenity}
                        defaultChecked={
                          studio
                            ? studio.amenities.includes(amenity)
                            : index < 2
                        }
                        className="size-4 accent-[#59644d]"
                      />
                      {amenity}
                    </label>
                  )
                )}
              </div>
            </fieldset>

            <label className="block text-sm font-medium text-[#383a32]">
              Detailed Overview
              <textarea
                name="overview"
                rows={4}
                defaultValue={studio?.overview ?? ""}
                placeholder="Describe studio lighting, acoustics, and load-in details..."
                className="mt-2 min-h-28 w-full resize-y rounded-lg border border-[#eee9e1] bg-[#faf8f4] px-3 py-2.5 text-sm text-[#292820] outline-none transition placeholder:text-[#99958e] focus:border-[#536047] focus:ring-2 focus:ring-[#536047]/15"
              />
            </label>
          </div>

          <div className="mt-5 grid grid-cols-1 gap-4 border-t border-[#eee9e1] pt-5 sm:grid-cols-2">
            <label className="block text-sm font-medium text-[#383a32]">
              Host Name (Read-only)
              <input
                value={hostName}
                readOnly
                className={`${fieldClassName} mt-2 border-transparent bg-[#f2efe8] text-[#76736b]`}
              />
            </label>
            <label className="block text-sm font-medium text-[#383a32]">
              Host Email (Read-only)
              <input
                value={hostEmail}
                readOnly
                className={`${fieldClassName} mt-2 border-transparent bg-[#f2efe8] text-[#76736b]`}
              />
            </label>
          </div>

          <div className="mt-6 flex flex-col-reverse items-stretch justify-end gap-3 sm:flex-row sm:items-center">
            <Link
              href={isEditing ? "/my-studios" : "/"}
              className="inline-flex h-10 items-center justify-center rounded-full border border-[#e8e5de] px-5 text-sm font-medium text-[#373830] transition-colors hover:bg-[#f7f5f0]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              disabled={isSubmitting}
              className="inline-flex h-10 items-center justify-center rounded-full bg-[#1b3a2b] px-5 text-sm font-semibold text-[#f7f5f0] transition-colors hover:bg-[#1b3a2b]/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1b3a2b]"
            >
              {isSubmitting
                ? isEditing
                  ? "Saving..."
                  : "Publishing..."
                : isEditing
                  ? "Save Changes"
                  : "Publish Studio"}
            </button>
          </div>

          {notice && (
            <p
              role="alert"
              className="mt-4 rounded-lg bg-[#f7f5f0] px-4 py-3 text-sm text-[#59644d]"
            >
              {notice}
            </p>
          )}
        </form>
      </main>
  )
}
