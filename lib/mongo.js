import { MongoClient } from "mongodb";

const uri = process.env.MONGODB_URI;
if (!uri) throw new Error("MONGODB_URI is not set. Add it to .env.local");

// Dev me hot-reload se duplicate connections na bane, isliye global cache
const globalForMongo = globalThis;

if (!globalForMongo._mongoClient) {
  globalForMongo._mongoClient = new MongoClient(uri, {
    serverApi: { version: "1", strict: true, deprecationErrors: true },
  });
}

export async function getDb() {
  const client = globalForMongo._mongoClient;
  if (!globalForMongo._mongoConnected) {
    globalForMongo._mongoConnected = client.connect();
  }
  await globalForMongo._mongoConnected;
  return client.db(process.env.MONGODB_DB || "vgu-online");
}
