import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"
import { proxyToBackend } from "@/lib/backend-api"

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to publish a studio." },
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
    return NextResponse.json({ error: "Invalid studio details." }, { status: 400 })
  }

  return proxyToBackend("/api/studios", "POST", {
    ...body,
    hostUserId: session.user.id,
    hostName: session.user.name,
    hostEmail: session.user.email,
  })
}
