import type { Metadata } from "next"
import { Suspense } from "react"

import { AuthForm } from "@/components/auth-form"
import { AuthLayout } from "@/components/auth-layout"

export const metadata: Metadata = {
  title: "Login | StudioSpace",
  description: "Log in to your StudioSpace account.",
}

export default function LoginPage({ searchParams }: PageProps<"/login">) {
  return (
    <Suspense
      fallback={
        <AuthLayout
          heading="Login to your account"
          description="Enter your email and password to continue."
          panelHeading="Welcome Back"
          panelDescription="Log in to access your dashboard, bookings and more."
        >
          <p className="text-sm text-zinc-600">Loading login form...</p>
        </AuthLayout>
      }
    >
      <LoginPageContent searchParams={searchParams} />
    </Suspense>
  )
}

async function LoginPageContent({
  searchParams,
}: {
  searchParams: PageProps<"/login">["searchParams"]
}) {
  const { callbackURL } = await searchParams
  const redirectURL = Array.isArray(callbackURL) ? callbackURL[0] : callbackURL

  return (
    <AuthLayout
      heading="Login to your account"
      description="Enter your email and password to continue."
      panelHeading="Welcome Back"
      panelDescription="Log in to access your dashboard, bookings and more."
    >
      <AuthForm mode="login" callbackURL={redirectURL} />
    </AuthLayout>
  )
}
