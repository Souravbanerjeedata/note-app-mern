import mongoose from "mongoose";

let connectionPromise;

export const connectDb = async () => {
  if (mongoose.connection.readyState === 1) return mongoose.connection;
  if (!process.env.MONGO_URI) {
    throw new Error("MONGO_URI is not configured.");
  }

  if (!connectionPromise) {
    connectionPromise = mongoose.connect(process.env.MONGO_URI).catch((error) => {
      connectionPromise = undefined;
      throw error;
    });
  }

  const connection = await connectionPromise;
  console.log("MONGODB CONNECTED SUCCESSFULLY");
  return connection;
};
