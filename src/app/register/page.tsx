import type { Metadata } from "next"
import { Suspense } from "react"

import { AuthForm } from "@/components/auth-form"
import { AuthLayout } from "@/components/auth-layout"

export const metadata: Metadata = {
  title: "Create an Account | StudioSpace",
  description: "Create your StudioSpace account and start booking creative spaces.",
}

export default function RegisterPage({
  searchParams,
}: PageProps<"/register">) {
  return (
    <Suspense
      fallback={
        <AuthLayout
          heading="Create an account"
          description="Let’s get started."
          panelHeading="Join StudioSpace"
          panelDescription="Create your account to start booking amazing spaces."
        >
          <p className="text-sm text-zinc-600">Loading registration form...</p>
        </AuthLayout>
      }
    >
      <RegisterPageContent searchParams={searchParams} />
    </Suspense>
  )
}

async function RegisterPageContent({
  searchParams,
}: {
  searchParams: PageProps<"/register">["searchParams"]
}) {
  const { callbackURL } = await searchParams
  const redirectURL = Array.isArray(callbackURL) ? callbackURL[0] : callbackURL

  return (
    <AuthLayout
      heading="Create an account"
      description="Let’s get started."
      panelHeading="Join StudioSpace"
      panelDescription="Create your account to start booking amazing spaces."
    >
      <AuthForm mode="register" callbackURL={redirectURL} />
    </AuthLayout>
  )
}
