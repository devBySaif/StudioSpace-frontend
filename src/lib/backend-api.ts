import { NextResponse } from "next/server"

import { getTokenFromServer } from "./get-token-from-server"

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

  let token: string | undefined
  try {
    token = await getTokenFromServer()
  } catch (error) {
    console.error("Unable to retrieve a Better Auth JWT for the backend request.", error)
    return NextResponse.json(
      { error: "Unable to authorize this request. Please sign in again." },
      { status: 401 },
    )
  }

  if (!token) {
    return NextResponse.json(
      { error: "Unable to authorize this request. Please sign in again." },
      { status: 401 },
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
        Authorization: `Bearer ${token}`,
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
