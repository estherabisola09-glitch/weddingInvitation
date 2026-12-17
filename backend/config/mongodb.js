import { setServers } from "node:dns/promises";
import mongoose from "mongoose";
import { DB_URL } from "../config/env.js";

// Force stable DNS lookups to fix the Windows Node.js connection timeout bug
try {
  setServers(["1.1.1.1", "8.8.8.8"]);
} catch (dnsError) {
  console.warn("DNS fallback could not be set:", dnsError.message);
}

const connectDB = async () => {
  try {
    await mongoose.connect(DB_URL);
    console.log("MongoDB Connected Successfully");
  } catch (error) {
    console.error("MongoDB Connection Error:", error.message);
    process.exit(1);
  }
};

export default connectDB;
