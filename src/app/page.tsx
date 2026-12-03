import { Banner } from "@/components/banner"
import { BrowseByCategories } from "@/components/browse-by-categories"
import { FeaturedStudios } from "@/components/featured-studios"
import { Footer } from "@/components/footer"
import { Guarantee } from "@/components/guarantee"
import { HowBookingWorks } from "@/components/how-booking-works"
import { Navbar } from "@/components/navbar"

export default function Home() {
  return (
    <div className="min-h-screen bg-white">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:px-6">
        <Navbar />
        <Banner />
        <FeaturedStudios />
        <BrowseByCategories />
        <HowBookingWorks />
        <Guarantee />
        <Footer className="mb-2" />
      </div>
    </div>
  )
}
