import type { Metadata } from "next"

import { AuthForm } from "@/components/auth-form"
import { AuthLayout } from "@/components/auth-layout"

export const metadata: Metadata = {
  title: "Create an Account | StudioSpace",
  description: "Create your StudioSpace account and start booking creative spaces.",
}

export default function RegisterPage() {
  return (
    <AuthLayout
      heading="Create an account"
      description="Let’s get started."
      panelHeading="Join StudioSpace"
      panelDescription="Create your account to start booking amazing spaces."
    >
      <AuthForm mode="register" />
    </AuthLayout>
  )
}
