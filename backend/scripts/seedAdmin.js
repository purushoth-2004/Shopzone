import "dotenv/config";
import mongoose from "mongoose";
import User from "../src/models/User.js";
import { connectDB } from "../src/config/db.js";

try {
  await connectDB();
  const email = (process.env.ADMIN_EMAIL || "admin@shopzone.local").toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!password || password.length < 8) throw new Error("Set ADMIN_PASSWORD (8+ characters) in backend/.env");
  let admin = await User.findOne({ email });
  if (admin) {
    admin.name = process.env.ADMIN_NAME || "ShopZone Admin";
    admin.role = "admin";
    admin.sellerStatus = "not-seller";
    admin.password = password;
    await admin.save();
    console.log("Admin password updated:", email);
  } else {
    admin = await User.create({ name: process.env.ADMIN_NAME || "ShopZone Admin", email, password, role: "admin" });
    console.log("Admin created:", email);
  }
} catch (error) {
  console.error("Admin seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
