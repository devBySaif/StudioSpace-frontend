import { NextResponse } from "next/server"

export async function proxyToBackend(
  path: string,
  method: "POST" | "PATCH" | "DELETE",
  body: unknown,
) {
  const studioApiSecret = process.env.STUDIO_API_SECRET
  if (!studioApiSecret) {
    console.error("STUDIO_API_SECRET is missing from the frontend environment.")
    return NextResponse.json(
      { error: "The service is not configured. Please contact support." },
      { status: 503 },
    )
  }

  const backendBaseUrl = (
    process.env.BACKEND_API_URL ?? "http://localhost:8000"
  ).replace(/\/+$/, "")

  try {
    const backendResponse = await fetch(`${backendBaseUrl}${path}`, {
      method,
      headers: {
        "Content-Type": "application/json",
        "x-studiospace-internal-key": studioApiSecret,
      },
      body: JSON.stringify(body),
      cache: "no-store",
    })

    let responseBody: unknown
    try {
      responseBody = await backendResponse.json()
    } catch (error) {
      console.error("Backend returned an invalid API response.", error)
      return NextResponse.json(
        { error: "The service returned an invalid response." },
        { status: 502 },
      )
    }

    return NextResponse.json(responseBody, { status: backendResponse.status })
  } catch (error) {
    console.error(`Unable to reach the backend API for ${path}.`, error)
    return NextResponse.json(
      { error: "The service is unavailable. Please try again." },
      { status: 502 },
    )
  }
}
