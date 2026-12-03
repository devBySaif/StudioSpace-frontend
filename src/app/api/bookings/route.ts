import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"
import { proxyToBackend } from "@/lib/backend-api"

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to book a studio." },
      { status: 401 },
    )
  }

  let body: unknown
  try {
    body = await request.json()
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 })
  }
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    return NextResponse.json({ error: "Invalid booking details." }, { status: 400 })
  }

  return proxyToBackend("/api/bookings", "POST", {
    ...body,
    userId: session.user.id,
    userName: session.user.name,
    userEmail: session.user.email,
  })
}
