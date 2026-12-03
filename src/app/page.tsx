import { Suspense } from "react"

import { AboutUs } from "@/components/about-us"
import { Banner } from "@/components/banner"
import { BrowseByCategories } from "@/components/browse-by-categories"
import { FeaturedStudios } from "@/components/featured-studios"
import { Footer } from "@/components/footer"
import { HowBookingWorks } from "@/components/how-booking-works"
import { LoadingSpinner } from "@/components/loading-spinner"
import { Navbar } from "@/components/navbar"
import { ScrollReveal } from "@/components/scroll-reveal"

export default function Home() {
  return (
    <div className="min-h-screen bg-white dark:bg-black">
      <Navbar />
      <Banner />
      <main className="mx-auto flex w-full max-w-6xl flex-col gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:px-6">
        <ScrollReveal>
          <Suspense
            fallback={
              <section
                id="featured-studios"
                className="rounded-[20px] bg-[#f7f5f0] px-4 py-10 sm:px-6 md:px-8"
              >
                <LoadingSpinner label="Loading studios..." />
              </section>
            }
          >
            <FeaturedStudios />
          </Suspense>
        </ScrollReveal>
        <ScrollReveal>
          <BrowseByCategories />
        </ScrollReveal>
        <ScrollReveal>
          <HowBookingWorks />
        </ScrollReveal>
        <ScrollReveal>
          <AboutUs />
        </ScrollReveal>
      </main>
      <ScrollReveal>
        <Footer className="mt-0" />
      </ScrollReveal>
    </div>
  )
}
