import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "../src/models/Product.js";
import User from "../src/models/User.js";

dotenv.config();

const products = [
  ["Premium Smart TV", "Electronics", 24999, 15],
  ["Wireless Power Bank", "Electronics", 999, 30],
  ["Gaming Headset", "Electronics", 1799, 20],
  ["USB-C Fast Charger", "Electronics", 499, 40],
  ["Smart LED Bulb", "Electronics", 299, 50],
  ["Men's Casual Shirt", "Fashion", 799, 25],
  ["Women's Kurti", "Fashion", 899, 20],
  ["Denim Jeans", "Fashion", 1299, 30],
  ["Sports Running Shoes", "Fashion", 1899, 18],
  ["Leather Wallet", "Fashion", 599, 35],
  ["Wooden Coffee Table", "Home", 2999, 10],
  ["Soft Cotton Bedsheet", "Home", 999, 25],
  ["Stainless Steel Cookware", "Home", 1499, 15],
  ["Wall Clock", "Home", 499, 30],
  ["Kitchen Mixer Grinder", "Home", 2499, 12],
  ["Vitamin C Face Serum", "Beauty", 399, 40],
  ["Hair Care Shampoo", "Beauty", 299, 35],
  ["Premium Yoga Mat", "Sports", 699, 25],
  ["Cricket Bat", "Sports", 1299, 12],
  ["Programming Guide Book", "Books", 549, 20]
];

async function seed() {
  try {
    await mongoose.connect(process.env.MONGODB_URI);

    const seller = await User.findOne({
      email: "demo.seller@shopzone.local"
    });

    if (!seller) {
      throw new Error("Demo seller not found. Run npm run seed:demo first.");
    }

    for (const [name, category, price, stock] of products) {
      await Product.updateOne(
        { name, seller: seller._id },
        {
          $setOnInsert: {
            name,
            category,
            price,
            stock,
            description: `${name} - Quality product from ShopZone.`,
            seller: seller._id,
            images: [],
            isActive: true
          }
        },
        { upsert: true }
      );
    }

    console.log("20 new products added successfully!");
  } catch (error) {
    console.error("Product seeding failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
