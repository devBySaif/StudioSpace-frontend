import { Banner } from "@/components/banner"
import { FeaturedStudios } from "@/components/featured-studios"
import { Navbar } from "@/components/navbar"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:px-6">
        <Navbar />
        <Banner />
        <FeaturedStudios className="mb-4 sm:mb-6" />
      </div>
    </div>
  )
}
