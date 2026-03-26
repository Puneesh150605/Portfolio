import mongoose from "mongoose";

const MONGODB_URI =
  process.env.MONGODB_URI || "mongodb://127.0.0.1:27017/puneesh_portfolio";

/**
 * Reuse connection across Vercel serverless invocations (warm / same isolate).
 */
export async function connectDb() {
  if (mongoose.connection.readyState === 1) return;

  try {
    await mongoose.connect(MONGODB_URI, {
      serverSelectionTimeoutMS: 8000,
    });
  } catch (e) {
    console.warn("MongoDB connection failed:", e.message);
  }
}

export function isDbConnected() {
  return mongoose.connection.readyState === 1;
}
