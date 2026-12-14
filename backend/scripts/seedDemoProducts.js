import "dotenv/config";
import mongoose from "mongoose";
import User from "../src/models/User.js";
import Product from "../src/models/Product.js";
import { connectDB } from "../src/config/db.js";
const catalog = [
  ["Wireless Bluetooth Headphones","Electronics",1299,"https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=800"],
  ["Smart Fitness Watch","Electronics",1899,"https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=800"],
  ["Everyday Casual Sneakers","Fashion",1499,"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=800"],
  ["Classic Travel Backpack","Fashion",999,"https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=800"],
  ["Minimal Table Lamp","Home",799,"https://images.unsplash.com/photo-1507473885765-e6ed057f782c?w=800"],
  ["Daily Skincare Essentials","Beauty",649,"https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?w=800"],
  ["Modern Reading Book","Books",399,"https://images.unsplash.com/photo-1544947950-fa07a98d237f?w=800"],
  ["Yoga Mat Premium","Sports",599,"https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800"]
];
try {
  await connectDB();
  const email = "demo.seller@shopzone.local";
  let seller = await User.findOne({ email });
  if (!seller) seller = await User.create({ name:"ShopZone Demo Seller", email, password:process.env.DEMO_SELLER_PASSWORD || "ShopZoneDemo123", role:"seller", sellerStatus:"approved" });
  else if (seller.sellerStatus !== "approved") { seller.sellerStatus="approved"; await seller.save(); }
  for (const [name,category,price,imageUrl] of catalog) {
    await Product.updateOne({ name, seller:seller._id }, { $setOnInsert:{ seller:seller._id,name,category,price,stock:25,imageUrl,status:"approved",isActive:true,description:`Great value ${name.toLowerCase()} from ShopZone.` } }, { upsert:true });
  }
  console.log("Demo catalog ready. Demo seller:", email, "Password: ShopZoneDemo123");
} catch (error) { console.error("Demo seed failed:",error.message); process.exitCode=1; }
finally { await mongoose.disconnect(); }
