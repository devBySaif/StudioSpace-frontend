import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"
import { proxyToBackend } from "@/lib/backend-api"

type RouteContext = { params: Promise<{ id: string }> }

async function updateStudio(request: Request, context: RouteContext) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to manage your studio." },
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

  const { id } = await context.params
  return proxyToBackend(`/api/studios/${encodeURIComponent(id)}`, "PATCH", {
    ...body,
    hostUserId: session.user.id,
  })
}

export async function PATCH(request: Request, context: RouteContext) {
  return updateStudio(request, context)
}

export async function DELETE(_request: Request, context: RouteContext) {
  const session = await auth.api.getSession({ headers: await headers() })
  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to manage your studio." },
      { status: 401 },
    )
  }

  const { id } = await context.params
  return proxyToBackend(`/api/studios/${encodeURIComponent(id)}`, "DELETE", {
    hostUserId: session.user.id,
  })
}
