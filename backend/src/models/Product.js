import mongoose from "mongoose";
const schema = new mongoose.Schema({
  seller: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
  name: { type: String, required: true, trim: true },
  description: { type: String, default: "" },
  category: { type: String, required: true },
  price: { type: Number, required: true, min: 0 },
  stock: { type: Number, required: true, min: 0, default: 0 },
  imageUrl: { type: String, default: "https://placehold.co/600x400?text=ShopZone" },
  status: { type: String, enum: ["pending", "approved", "rejected"], default: "pending" },
  isActive: { type: Boolean, default: true },
  ratingAverage: { type: Number, default: 0 }
}, { timestamps: true });
schema.index({ name: "text", description: "text", category: "text" });
export default mongoose.model("Product", schema);
