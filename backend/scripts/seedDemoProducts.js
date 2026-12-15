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
  ["Yoga Mat Premium","Sports",599,"https://images.unsplash.com/photo-1592432678016-e910b452f9a2?w=800"],

  ["Premium Wireless Earbuds","Electronics",1599,"https://images.unsplash.com/photo-1606220945770-b5b6c2c55bf1?w=800"],
  ["Portable Bluetooth Speaker","Electronics",1199,"https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=800"],
  ["Mechanical Gaming Keyboard","Electronics",2499,"https://images.unsplash.com/photo-1587829741301-dc798b83add3?w=800"],
  ["Wireless Computer Mouse","Electronics",699,"https://images.unsplash.com/photo-1527864550417-7fd91fc51a46?w=800"],
  ["Classic Men's Watch","Fashion",1799,"https://images.unsplash.com/photo-1524592094714-0f0654e20314?w=800"],
  ["Women's Handbag","Fashion",1299,"https://images.unsplash.com/photo-1584917865442-de89df76afd3?w=800"],
  ["Premium Sunglasses","Fashion",899,"https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=800"],
  ["Comfortable Running Shoes","Fashion",1999,"https://images.unsplash.com/photo-1460353581641-37baddab0fa2?w=800"],
  ["Modern Office Chair","Home",3499,"https://images.unsplash.com/photo-1505843490701-5be5d0b4a6d7?w=800"],
  ["Decorative Indoor Plant","Home",499,"https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800"],
  ["Electric Coffee Maker","Home",2299,"https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=800"],
  ["Face Care Gift Set","Beauty",799,"https://images.unsplash.com/photo-1556229010-6c3f2c9ca5f8?w=800"],
  ["Fitness Dumbbell Set","Sports",1499,"https://images.unsplash.com/photo-1583454110551-21f2fa2afe61?w=800"],
  ["Professional Football","Sports",699,"https://images.unsplash.com/photo-1574629810360-7efbbe195018?w=800"],
  ["Inspirational Notebook","Books",249,"https://images.unsplash.com/photo-1531346878377-a5be20888e57?w=800"],
  ["Travel Water Bottle","Sports",399,"https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=800"],
  ["Laptop Protective Sleeve","Electronics",899,"https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=800"],
  ["Cotton Casual T-Shirt","Fashion",499,"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=800"],
  ["Kitchen Storage Organizer","Home",599,"https://images.unsplash.com/photo-1556911220-bff31c812dba?w=800"],
  ["Premium Novel Collection","Books",549,"https://images.unsplash.com/photo-1512820790803-83ca734da794?w=800"]
];

try {
  await connectDB();

  const email = "demo.seller@shopzone.local";
  let seller = await User.findOne({ email });

  if (!seller) {
    seller = await User.create({
      name: "ShopZone Demo Seller",
      email,
      password: process.env.DEMO_SELLER_PASSWORD || "ShopZoneDemo123",
      role: "seller",
      sellerStatus: "approved"
    });
  } else if (seller.sellerStatus !== "approved") {
    seller.sellerStatus = "approved";
    await seller.save();
  }

  let added = 0;

  for (const [name, category, price, imageUrl] of catalog) {
    const result = await Product.updateOne(
      { name, seller: seller._id },
      {
        $setOnInsert: {
          seller: seller._id,
          name,
          category,
          price,
          stock: 25,
          imageUrl,
          status: "approved",
          isActive: true,
          description: `Great value ${name.toLowerCase()} from ShopZone.`
        }
      },
      { upsert: true }
    );

    if (result.upsertedCount > 0) added++;
  }

  console.log("ShopZone catalog ready!");
  console.log("Products in seed catalog:", catalog.length);
  console.log("New products added:", added);
  console.log("Demo seller:", email);
} catch (error) {
  console.error("Demo seed failed:", error.message);
  process.exitCode = 1;
} finally {
  await mongoose.disconnect();
}
