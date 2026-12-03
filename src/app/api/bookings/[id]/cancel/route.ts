import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"
import { proxyToBackend } from "@/lib/backend-api"

export async function PATCH(
  _request: Request,
  context: { params: Promise<{ id: string }> },
) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to manage your bookings." },
      { status: 401 },
    )
  }

  const { id } = await context.params
  return proxyToBackend(
    `/api/bookings/${encodeURIComponent(id)}/cancel`,
    "PATCH",
    { userId: session.user.id },
  )
}
