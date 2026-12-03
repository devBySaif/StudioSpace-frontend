import { Banner } from "@/components/banner"
import { Navbar } from "@/components/navbar"

export default function Home() {
  return (
    <div className="min-h-screen bg-zinc-950 bg-[radial-gradient(rgba(255,255,255,0.08)_1px,transparent_1px)] [background-size:16px_16px]">
      <div className="mx-auto flex min-h-screen max-w-6xl flex-col gap-3 px-3 py-3 sm:gap-4 sm:px-4 sm:py-4 md:px-6">
        <Navbar />
        <Banner className="flex-1" />
      </div>
    </div>
  )
}
