"use client"

import { useMemo, useState } from "react"
import { Search } from "lucide-react"

import { StudioCard } from "@/components/studio-card"
import { STUDIO_CATEGORIES } from "@/lib/studio-categories"
import type { Studio } from "@/lib/studios"

type StudioDirectoryProps = {
  studios: Studio[]
  initialCategory: string
}

type PriceFilter = "any" | "under-50" | "50-100" | "over-100"

export function StudioDirectory({
  studios,
  initialCategory,
}: StudioDirectoryProps) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState(
    (STUDIO_CATEGORIES as readonly string[]).includes(initialCategory)
      ? initialCategory
      : "All",
  )
  const [priceFilter, setPriceFilter] = useState<PriceFilter>("any")

  const filteredStudios = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase()

    return studios
      .filter((studio) => {
        const matchesQuery =
          !normalizedQuery ||
          `${studio.title} ${studio.category} ${studio.location}`
            .toLowerCase()
            .includes(normalizedQuery)
        const matchesCategory =
          category === "All" || studio.category === category
        const matchesPrice =
          priceFilter === "any" ||
          (priceFilter === "under-50" && studio.hourlyRate < 50) ||
          (priceFilter === "50-100" &&
            studio.hourlyRate >= 50 &&
            studio.hourlyRate <= 100) ||
          (priceFilter === "over-100" && studio.hourlyRate > 100)

        return matchesQuery && matchesCategory && matchesPrice
      })
      .sort((left, right) => right.createdAt.localeCompare(left.createdAt))
  }, [category, priceFilter, query, studios])

  return (
    <div className="mt-6 overflow-hidden rounded-2xl border border-[#eee9e1] bg-white">
      <form
        role="search"
        onSubmit={(event) => event.preventDefault()}
        className="flex items-center gap-2 border-b border-[#eee9e1] p-3 sm:p-4"
      >
        <label className="sr-only" htmlFor="studio-search">
          Search studios
        </label>
        <input
          id="studio-search"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
          placeholder="Search studios by name, city, or gear..."
          className="h-10 min-w-0 flex-1 rounded-lg border border-[#eee9e1] bg-[#faf8f4] px-3 text-sm outline-none focus:border-[#536047] focus:ring-2 focus:ring-[#536047]/15"
        />
        <button
          type="submit"
          aria-label="Search studios"
          className="flex size-10 items-center justify-center rounded-lg bg-[#4d5a40] text-white hover:bg-[#3f4b34]"
        >
          <Search className="size-4" aria-hidden />
        </button>
      </form>

      <div className="flex gap-2 overflow-x-auto border-b border-[#eee9e1] px-3 py-3 sm:flex-wrap sm:px-4">
        {["All", ...STUDIO_CATEGORIES].map((item) => (
          <button
            key={item}
            type="button"
            aria-pressed={category === item}
            onClick={() => setCategory(item)}
            className={`shrink-0 rounded-full border px-3 py-1.5 text-xs font-medium transition-colors ${
              category === item
                ? "border-[#4d5a40] bg-[#4d5a40] text-white"
                : "border-[#eee9e1] bg-white text-[#45463e] hover:bg-[#f7f5f0]"
            }`}
          >
            {item}
          </button>
        ))}
      </div>

      <div className="grid min-h-96 lg:grid-cols-[200px_minmax(0,1fr)]">
        <aside className="border-b border-[#eee9e1] p-4 lg:border-r lg:border-b-0">
          <div className="flex items-center justify-between">
            <h2 className="font-medium text-[#24251f]">Filters</h2>
            <button
              type="button"
              onClick={() => {
                setQuery("")
                setCategory("All")
                setPriceFilter("any")
              }}
              className="text-xs text-[#68705b] underline underline-offset-2"
            >
              Clear all
            </button>
          </div>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium text-[#3b3d35]">
              Price range
            </legend>
            <div className="mt-2 space-y-2 text-sm text-[#62635b]">
              {[
                ["any", "Any price"],
                ["under-50", "Under $50 / hr"],
                ["50-100", "$50 – $100 / hr"],
                ["over-100", "$100+ / hr"],
              ].map(([value, label]) => (
                <label key={value} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="price-filter"
                    value={value}
                    checked={priceFilter === value}
                    onChange={() => setPriceFilter(value as PriceFilter)}
                    className="accent-[#59644d]"
                  />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>

          <fieldset className="mt-5">
            <legend className="text-sm font-medium text-[#3b3d35]">
              Category
            </legend>
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value)}
              className="mt-2 h-10 w-full rounded-lg border border-[#eee9e1] bg-[#faf8f4] px-3 text-sm"
            >
              <option>All</option>
              {STUDIO_CATEGORIES.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </fieldset>
        </aside>

        <section className="p-3 sm:p-5" aria-live="polite">
          <div className="mb-4 flex items-center justify-between gap-3">
            <h2 className="font-serif text-xl font-semibold text-[#24251f]">
              Studios
            </h2>
            <p className="text-xs text-[#73736c] sm:text-sm">
              Showing {filteredStudios.length} of {studios.length} studios
            </p>
          </div>

          {filteredStudios.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
              {filteredStudios.map((studio) => (
                <StudioCard key={studio.id} studio={studio} />
              ))}
            </div>
          ) : (
            <div className="rounded-xl border border-dashed border-[#d9d6ce] px-4 py-12 text-center">
              <p className="font-medium text-[#24251f]">
                {studios.length === 0
                  ? "No studios have been published yet."
                  : "No studios match these filters."}
              </p>
              <p className="mt-1 text-sm text-[#73736c]">
                Try another search or choose a different category.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  )
}
