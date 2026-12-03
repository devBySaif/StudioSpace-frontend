import { mongodbAdapter } from "better-auth/adapters/mongodb"
import { betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"
import { MongoClient } from "mongodb"

const mongoUri = process.env.MONGODB_URI

if (!mongoUri) {
  throw new Error("MONGODB_URI is required in the frontend environment.")
}

const globalForMongo = globalThis as typeof globalThis & {
  betterAuthMongoClient?: MongoClient
}

const mongoClient =
  globalForMongo.betterAuthMongoClient ?? new MongoClient(mongoUri)

if (process.env.NODE_ENV !== "production") {
  globalForMongo.betterAuthMongoClient = mongoClient
}

export const database = mongoClient.db("StudioSpace")

export const auth = betterAuth({
  database: mongodbAdapter(database, {
    client: mongoClient,
    usePlural: false,
  }),
  emailAndPassword: {
    enabled: true,
  },
  plugins: [nextCookies()],
})