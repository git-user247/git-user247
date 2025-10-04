import mongoose from "mongoose"

const MONGODB_URI = process.env.MONGODB_URI

declare global {
  // eslint-disable-next-line no-var
  var _mongooseConn: Promise<typeof mongoose> | undefined
}

export async function dbConnect() {
  if (!MONGODB_URI) {
    // Avoid hard crash so app can render parts not hitting DB.
    console.warn("[v0] MONGODB_URI not set. DB calls will fail if invoked.")
    throw new Error("Missing MONGODB_URI")
  }

  if (!global._mongooseConn) {
    global._mongooseConn = mongoose
      .connect(MONGODB_URI, {
        dbName: process.env.MONGODB_DB || undefined,
      })
      .then((m) => {
        return m
      })
  }
  return global._mongooseConn
}
