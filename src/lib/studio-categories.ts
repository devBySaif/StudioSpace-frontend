export const STUDIO_CATEGORIES = [
  "Photo Studio",
  "Podcast Room",
  "Music Studio",
  "Film Set",
  "Dance Studio",
  "Art Workshop",
] as const

export type StudioCategory = (typeof STUDIO_CATEGORIES)[number]

export const STUDIO_CATEGORY_IMAGES: Record<StudioCategory, string> = {
  "Photo Studio":
    "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
  "Podcast Room":
    "https://images.unsplash.com/photo-1590602847861-f357a9332bbc?auto=format&fit=crop&w=1200&q=80",
  "Music Studio":
    "https://images.unsplash.com/photo-1598488035139-bdbb2231ce04?auto=format&fit=crop&w=1200&q=80",
  "Film Set":
    "https://images.unsplash.com/photo-1478737270239-2f02b77fc618?auto=format&fit=crop&w=1200&q=80",
  "Dance Studio":
    "https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?auto=format&fit=crop&w=1200&q=80",
  "Art Workshop":
    "https://images.unsplash.com/photo-1513364776144-60967b0f800f?auto=format&fit=crop&w=1200&q=80",
}

export function getStudioCategoryImage(category: string) {
  return STUDIO_CATEGORY_IMAGES[
    category as keyof typeof STUDIO_CATEGORY_IMAGES
  ] ?? STUDIO_CATEGORY_IMAGES["Photo Studio"]
}
