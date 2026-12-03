import { headers } from "next/headers"
import { NextResponse } from "next/server"

import { auth } from "@/lib/auth"

export async function POST(request: Request) {
  const session = await auth.api.getSession({ headers: await headers() })

  if (!session) {
    return NextResponse.json(
      { error: "Please sign in to publish a studio." },
      { status: 401 },
    )
  }

  const studioApiSecret = process.env.STUDIO_API_SECRET
  if (!studioApiSecret) {
    console.error("STUDIO_API_SECRET is missing from the frontend environment.")
    return NextResponse.json(
      { error: "Studio publishing is not configured. Please contact support." },
      { status: 503 },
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

  const backendBaseUrl = (
    process.env.BACKEND_API_URL ?? "http://localhost:8000"
  ).replace(/\/+$/, "")

  try {
    const backendResponse = await fetch(`${backendBaseUrl}/api/studios`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-studiospace-internal-key": studioApiSecret,
      },
      body: JSON.stringify({
        ...body,
        hostUserId: session.user.id,
        hostName: session.user.name,
        hostEmail: session.user.email,
      }),
      cache: "no-store",
    })

    let responseBody: unknown
    try {
      responseBody = await backendResponse.json()
    } catch (error) {
      console.error("Backend returned an invalid studio API response.", error)
      return NextResponse.json(
        { error: "The studio service returned an invalid response." },
        { status: 502 },
      )
    }

    return NextResponse.json(responseBody, { status: backendResponse.status })
  } catch (error) {
    console.error("Unable to reach the studio backend API.", error)
    return NextResponse.json(
      { error: "The studio service is unavailable. Please try again." },
      { status: 502 },
    )
  }
}
