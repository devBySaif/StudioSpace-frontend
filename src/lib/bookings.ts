import { ObjectId, type WithId } from "mongodb"
import { connection } from "next/server"

import { database } from "@/lib/auth"

export const BOOKINGS_COLLECTION = "bookings"

export type BookingStatus = "pending" | "confirmed" | "completed" | "cancelled"

export type BookingDocument = {
  studioId: string
  studioTitle: string
  imageUrl: string
  category: string
  location: string
  userId: string
  userName: string
  userEmail: string
  startsAt: Date
  durationHours: number
  hourlyRate: number
  totalPrice: number
  status: BookingStatus
  createdAt: Date
  cancelledAt?: Date
  slotStarts?: Date[]
}

export type Booking = Omit<
  BookingDocument,
  "startsAt" | "createdAt" | "cancelledAt" | "slotStarts"
> & {
  id: string
  startsAt: string
  endsAt: string
  createdAt: string
  cancelledAt?: string
}

function toBooking(document: WithId<BookingDocument>): Booking {
  const startsAt = document.startsAt
  const endsAt = new Date(
    startsAt.getTime() + document.durationHours * 60 * 60 * 1000,
  )
  const status =
    document.status !== "cancelled" && endsAt.getTime() <= Date.now()
      ? "completed"
      : document.status

  return {
    id: document._id.toString(),
    studioId: document.studioId,
    studioTitle: document.studioTitle,
    imageUrl: document.imageUrl,
    category: document.category,
    location: document.location,
    userId: document.userId,
    userName: document.userName,
    userEmail: document.userEmail,
    startsAt: startsAt.toISOString(),
    endsAt: endsAt.toISOString(),
    durationHours: document.durationHours,
    hourlyRate: document.hourlyRate,
    totalPrice: document.totalPrice,
    status,
    createdAt: document.createdAt.toISOString(),
    ...(document.cancelledAt
      ? { cancelledAt: document.cancelledAt.toISOString() }
      : {}),
  }
}

export async function getBookingsForUser(userId: string) {
  await connection()

  const documents = await database
    .collection<BookingDocument>(BOOKINGS_COLLECTION)
    .find({ userId, status: { $ne: "cancelled" } })
    .sort({ startsAt: -1 })
    .limit(100)
    .toArray()

  return documents.map(toBooking)
}

export async function getBookingForUser(id: string, userId: string) {
  await connection()

  if (!ObjectId.isValid(id)) {
    return null
  }

  const document = await database.collection<BookingDocument>(
    BOOKINGS_COLLECTION,
  ).findOne({ _id: new ObjectId(id), userId })

  return document ? toBooking(document) : null
}
