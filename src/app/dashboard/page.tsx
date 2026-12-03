import { Suspense } from "react"
import Link from "next/link"
import { ArrowRight, Building2, CalendarDays, Plus } from "lucide-react"

import { ProtectedPageShell } from "@/components/protected-page-shell"
import { LoadingSpinner } from "@/components/loading-spinner"
import { requireUser } from "@/lib/require-user"

const dashboardLinks = [
  {
    title: "Add New Studio",
    description: "List a creative space for people to book.",
    href: "/add-studio",
    icon: Plus,
  },
  {
    title: "My Studio Listings",
    description: "Review your studio listings.",
    href: "/my-studios",
    icon: Building2,
  },
  {
    title: "My Bookings",
    description: "View your upcoming studio bookings.",
    href: "/my-bookings",
    icon: CalendarDays,
  },
]

export default function DashboardPage() {
  return (
    <ProtectedPageShell
      title="Dashboard"
      description="Manage your studio listings and bookings from one place."
    >
      <Suspense
        fallback={
          <LoadingSpinner label="Loading your dashboard..." className="min-h-48" />
        }
      >
        <AuthenticatedDashboardPage />
      </Suspense>
    </ProtectedPageShell>
  )
}

async function AuthenticatedDashboardPage() {
  const user = await requireUser("/dashboard")

  return (
    <>
      <p className="mb-5 text-lg font-medium text-zinc-800">
        Welcome, {user.name}
      </p>
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {dashboardLinks.map(({ title, description, href, icon: Icon }) => (
          <Link
            key={title}
            href={href}
            className="group rounded-xl border border-zinc-200 bg-white p-5 transition-shadow hover:shadow-md"
          >
            <Icon className="size-5 text-[#1b3a2b]" aria-hidden />
            <h2 className="mt-4 font-semibold text-zinc-900">{title}</h2>
            <p className="mt-1 text-sm text-zinc-600">{description}</p>
            <span className="mt-4 inline-flex items-center gap-1 text-sm font-medium text-[#1b3a2b]">
              Open
              <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
            </span>
          </Link>
        ))}
      </div>
    </>
  )
}
