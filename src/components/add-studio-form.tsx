"use client"

import Image from "next/image"
import Link from "next/link"
import { ChevronDown, Menu, Moon } from "lucide-react"
import { useState, type FormEvent } from "react"

const navigation = [
  { label: "Home", href: "/" },
  { label: "Explore Studios", href: "/#explore" },
  { label: "How It Works", href: "/#how-it-works" },
  { label: "About Us", href: "/#about" },
]

const fieldClassName =
  "h-[27px] w-full rounded-[5px] border border-[#eee9e1] bg-[#faf8f4] px-2 text-[10px] text-[#292820] outline-none transition focus:border-[#536047] focus:ring-2 focus:ring-[#536047]/15 placeholder:text-[#99958e]"

function StudioHeader() {
  return (
    <header className="relative z-10 border-b border-[#eae5dd] bg-[#faf8f4]">
      <div className="mx-auto flex h-10 max-w-6xl items-center justify-between px-3 sm:h-12 sm:px-5">
        <Link href="/" className="flex items-center gap-1.5">
          <Image
            src="/logo.svg"
            alt=""
            width={24}
            height={24}
            className="size-6"
            priority
          />
          <span className="font-serif text-[13px] font-semibold tracking-tight text-[#172619]">
            StudioSpace
          </span>
        </Link>

        <nav className="hidden items-center gap-5 md:flex" aria-label="Primary">
          {navigation.map((item) => (
            <Link
              key={item.label}
              href={item.href}
              className="text-[10px] text-[#283326] transition-colors hover:text-[#68734f]"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <span
            aria-hidden
            className="flex size-7 items-center justify-center rounded-full border border-[#eae5dd] bg-white text-[#343a2f]"
          >
            <Moon className="size-3.5" aria-hidden />
          </span>
          <div className="flex h-7 items-center gap-1 rounded-full border border-[#eae5dd] bg-white py-0.5 pl-1">
            <span
              aria-label="Alex Rivera"
              className="flex size-5 items-center justify-center rounded-full bg-[#6a755a] text-[8px] font-semibold text-white"
            >
              AR
            </span>
            <ChevronDown className="mr-1 size-3 text-[#55564d]" aria-hidden />
          </div>
          <details className="relative md:hidden">
            <summary className="flex size-7 cursor-pointer list-none items-center justify-center rounded-full border border-[#eae5dd] bg-white text-[#343a2f]">
              <Menu className="size-4" aria-hidden />
              <span className="sr-only">Open navigation menu</span>
            </summary>
            <nav
              aria-label="Mobile"
              className="absolute right-0 top-9 flex w-44 flex-col rounded-lg border border-[#eae5dd] bg-[#faf8f4] p-1 shadow-lg"
            >
              {navigation.map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className="rounded px-3 py-2 text-xs text-[#283326] hover:bg-[#efebe3]"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </div>
    </header>
  )
}

function StudioFooter() {
  return (
    <footer className="mt-auto bg-[#1d201c] px-4 py-4 text-[#f7f5f0]">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 text-[10px] sm:flex-row">
        <Link href="/" className="font-serif text-[13px] font-semibold">
          StudioSpace
        </Link>
        <p className="text-[#e7e4dc]">
          © 2026 StudioSpace. All rights reserved.
        </p>
        <span aria-hidden className="text-sm text-[#e7e4dc]">
          X
        </span>
      </div>
    </footer>
  )
}

export function AddStudioForm() {
  const [notice, setNotice] = useState("")

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    setNotice("Publishing isn't connected yet. Your studio details haven't been sent.")
  }

  return (
    <div className="flex min-h-screen flex-col bg-[#faf8f4] text-[#24251f]">
      <StudioHeader />

      <main className="mx-auto w-full max-w-[520px] flex-1 px-4 pb-7 pt-6 sm:px-5 sm:pt-7">
        <div className="mb-4">
          <h1 className="font-serif text-[23px] font-semibold leading-tight tracking-tight text-[#151a15] sm:text-[25px]">
            Add New Studio
          </h1>
          <p className="mt-1 text-[10px] leading-relaxed text-[#69675f]">
            List your creative workspace with transparent hourly pricing and specs.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="rounded-lg border border-[#eee9e1] bg-white p-4 shadow-[0_1px_2px_rgba(35,31,24,0.02)] sm:p-[18px]"
        >
          <div className="space-y-2.5">
            <label className="block text-[9px] font-medium text-[#383a32]">
              Studio Title
              <input
                name="title"
                required
                placeholder="e.g. The Lumina Studio"
                className={`${fieldClassName} mt-1`}
              />
            </label>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label className="block text-[9px] font-medium text-[#383a32]">
                Category
                <select
                  name="category"
                  defaultValue="Photo Studio"
                  className={`${fieldClassName} mt-1`}
                >
                  <option>Photo Studio</option>
                  <option>Podcast Room</option>
                  <option>Music Studio</option>
                  <option>Film Set</option>
                  <option>Dance Studio</option>
                  <option>Art Workshop</option>
                </select>
              </label>
              <label className="block text-[9px] font-medium text-[#383a32]">
                Location / Address
                <input
                  name="location"
                  required
                  placeholder="New York, NY"
                  className={`${fieldClassName} mt-1`}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label className="block text-[9px] font-medium text-[#383a32]">
                Hourly Rate ($)
                <input
                  name="hourlyRate"
                  type="number"
                  min="1"
                  defaultValue="80"
                  required
                  className={`${fieldClassName} mt-1`}
                />
              </label>
              <label className="block text-[9px] font-medium text-[#383a32]">
                Security Deposit ($)
                <input
                  name="securityDeposit"
                  type="number"
                  min="0"
                  defaultValue="150"
                  required
                  className={`${fieldClassName} mt-1`}
                />
              </label>
            </div>

            <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
              <label className="block text-[9px] font-medium text-[#383a32]">
                Max Capacity
                <input
                  name="capacity"
                  type="number"
                  min="1"
                  defaultValue="15"
                  required
                  className={`${fieldClassName} mt-1`}
                />
              </label>
              <label className="block text-[9px] font-medium text-[#383a32]">
                Image URL (imgbb)
                <input
                  name="imageUrl"
                  type="url"
                  placeholder="https://i.ibb.co/..."
                  className={`${fieldClassName} mt-1`}
                />
              </label>
            </div>

            <fieldset>
              <legend className="mb-1 text-[9px] font-medium text-[#383a32]">
                Amenities
              </legend>
              <div className="grid grid-cols-1 gap-1 sm:grid-cols-3">
                {["Cyclorama Wall", "Photo Lights", "Wi-Fi & Lounge"].map(
                  (amenity, index) => (
                    <label
                      key={amenity}
                      className="flex min-h-[26px] items-center gap-1.5 rounded-[5px] border border-[#eee9e1] px-1.5 text-[9px] text-[#41423c]"
                    >
                      <input
                        type="checkbox"
                        name="amenities"
                        value={amenity}
                        defaultChecked={index < 2}
                        className="size-3 accent-[#59644d]"
                      />
                      {amenity}
                    </label>
                  )
                )}
              </div>
            </fieldset>

            <label className="block text-[9px] font-medium text-[#383a32]">
              Detailed Overview
              <textarea
                name="overview"
                rows={4}
                placeholder="Describe studio lighting, acoustics, and load-in details..."
                className="mt-1 min-h-[64px] w-full resize-y rounded-[5px] border border-[#eee9e1] bg-[#faf8f4] px-2 py-2 text-[10px] text-[#292820] outline-none transition placeholder:text-[#99958e] focus:border-[#536047] focus:ring-2 focus:ring-[#536047]/15"
              />
            </label>
          </div>

          <div className="mt-2 grid grid-cols-1 gap-2 border-t border-[#eee9e1] pt-2 sm:grid-cols-2">
            <label className="block text-[9px] font-medium text-[#383a32]">
              Host Name (Read-only)
              <input
                value="Alex Rivera"
                readOnly
                className={`${fieldClassName} mt-1 border-transparent bg-[#f2efe8] text-[#76736b]`}
              />
            </label>
            <label className="block text-[9px] font-medium text-[#383a32]">
              Host Email (Read-only)
              <input
                value="alex.rivera@studiospace.io"
                readOnly
                className={`${fieldClassName} mt-1 border-transparent bg-[#f2efe8] text-[#76736b]`}
              />
            </label>
          </div>

          <div className="mt-3 flex flex-col-reverse items-stretch justify-end gap-2 sm:flex-row sm:items-center">
            <Link
              href="/"
              className="inline-flex h-7 items-center justify-center rounded-full border border-[#e8e5de] px-4 text-[10px] font-medium text-[#373830] transition-colors hover:bg-[#f7f5f0]"
            >
              Cancel
            </Link>
            <button
              type="submit"
              className="inline-flex h-7 items-center justify-center rounded-full bg-[#59644d] px-4 text-[10px] font-semibold text-white transition-colors hover:bg-[#48523e] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#59644d]"
            >
              Publish Studio
            </button>
          </div>

          {notice && (
            <p
              role="status"
              className="mt-3 rounded-md bg-[#f7f5f0] px-3 py-2 text-[10px] text-[#59644d]"
            >
              {notice}
            </p>
          )}
        </form>
      </main>

      <StudioFooter />
    </div>
  )
}
