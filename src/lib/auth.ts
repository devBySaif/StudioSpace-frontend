import { mongodbAdapter } from "better-auth/adapters/mongodb"
import { betterAuth } from "better-auth"
import { nextCookies } from "better-auth/next-js"
import { jwt } from "better-auth/plugins"
import { MongoClient } from "mongodb"

const mongoUri = process.env.MONGODB_URI
const googleClientId = process.env.BETTER_AUTH_GOOGLE_CLIENT_ID
const googleClientSecret = process.env.BETTER_AUTH_GOOGLE_CLIENT_SECRET

if (!mongoUri) {
  throw new Error("MONGODB_URI is required in the frontend environment.")
}

if (!googleClientId || !googleClientSecret) {
  throw new Error(
    "BETTER_AUTH_GOOGLE_CLIENT_ID and BETTER_AUTH_GOOGLE_CLIENT_SECRET are required in the frontend environment.",
  )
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
    autoSignIn: false,
    minPasswordLength: 6,
  },
  session: {
    cookieCache: {
      enabled: true,
      strategy: "jwt",
      maxAge: 7 * 24 * 60 * 60,
    },
  },
  socialProviders: {
    google: {
      clientId: googleClientId,
      clientSecret: googleClientSecret,
    },
  },
  plugins: [jwt(), nextCookies()],
})