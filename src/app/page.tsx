import { Banner } from "@/components/banner"
import { BrowseByCategories } from "@/components/browse-by-categories"
import { FeaturedStudios } from "@/components/featured-studios"
import { Footer } from "@/components/footer"
import { Guarantee } from "@/components/guarantee"
import { HowBookingWorks } from "@/components/how-booking-works"
import { Navbar } from "@/components/navbar"

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navbar />
      <Banner />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:px-6">
        <FeaturedStudios />
        <BrowseByCategories />
        <HowBookingWorks />
        <Guarantee />
      </main>
      <Footer className="mt-0" />
    </div>
  )
}
