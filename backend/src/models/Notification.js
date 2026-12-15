import mongoose from "mongoose";

const schema = new mongoose.Schema({
  recipient: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true, index: true },
  title: { type: String, required: true },
  message: { type: String, required: true },
  type: { type: String, enum: ["order", "order-status", "seller-status", "product", "general"], default: "general" },
  link: { type: String, default: "" },
  isRead: { type: Boolean, default: false }
}, { timestamps: true });

schema.index({ recipient: 1, createdAt: -1 });
export default mongoose.model("Notification", schema);
