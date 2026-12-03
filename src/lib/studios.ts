import { ObjectId, type WithId } from "mongodb"
import { connection } from "next/server"

import { database } from "@/lib/auth"
import { getStudioCategoryImage } from "@/lib/studio-categories"

export const STUDIOS_COLLECTION = "studios"

export type StudioDocument = {
  title: string
  category: string
  location: string
  hourlyRate: number
  securityDeposit: number
  capacity: number
  imageUrl: string
  amenities: string[]
  overview: string
  hostUserId: string
  hostName: string
  hostEmail: string
  createdAt: Date
}

export type Studio = Omit<StudioDocument, "createdAt"> & {
  id: string
  createdAt: string
}

function toStudio(document: WithId<StudioDocument>): Studio {
  return {
    id: document._id.toString(),
    title: document.title,
    category: document.category,
    location: document.location,
    hourlyRate: document.hourlyRate,
    securityDeposit: document.securityDeposit,
    capacity: document.capacity,
    imageUrl:
      document.imageUrl || getStudioCategoryImage(document.category),
    amenities: document.amenities,
    overview: document.overview,
    hostUserId: document.hostUserId,
    hostName: document.hostName,
    hostEmail: document.hostEmail,
    createdAt: document.createdAt.toISOString(),
  }
}

export async function getStudios(options?: {
  hostUserId?: string
  limit?: number
}) {
  await connection()

  const filter = options?.hostUserId
    ? { hostUserId: options.hostUserId }
    : {}
  const documents = await database
    .collection<StudioDocument>(STUDIOS_COLLECTION)
    .find(filter)
    .sort({ createdAt: -1 })
    .limit(options?.limit ?? 100)
    .toArray()

  return documents.map(toStudio)
}

export async function getStudioById(id: string) {
  await connection()

  if (!ObjectId.isValid(id)) {
    return null
  }

  const document = await database
    .collection<StudioDocument>(STUDIOS_COLLECTION)
    .findOne({ _id: new ObjectId(id) })

  return document ? toStudio(document) : null
}
