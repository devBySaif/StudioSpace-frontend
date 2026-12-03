import type { Metadata } from "next"

import { AuthForm } from "@/components/auth-form"
import { AuthLayout } from "@/components/auth-layout"

export const metadata: Metadata = {
  title: "Login | StudioSpace",
  description: "Log in to your StudioSpace account.",
}

export default function LoginPage() {
  return (
    <AuthLayout
      heading="Login to your account"
      description="Enter your email and password to continue."
      panelHeading="Welcome Back"
      panelDescription="Log in to access your dashboard, bookings and more."
    >
      <AuthForm mode="login" />
    </AuthLayout>
  )
}
