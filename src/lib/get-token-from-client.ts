"use client"

import { authClient } from "./auth-client"

export async function getTokenFromClient() {
  const { data, error } = await authClient.token()
  if (error) {
    throw new Error(error.message ?? "Unable to retrieve the authentication token.")
  }

  return data?.token
}
