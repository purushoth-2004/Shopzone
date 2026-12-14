import Product from "../models/Product.js";
import Order from "../models/Order.js";

export async function myProducts(req, res) {
  res.json({ products: await Product.find({ seller: req.user._id }).sort({ createdAt: -1 }) });
}
export async function createProduct(req, res) {
  if (req.user.sellerStatus !== "approved") return res.status(403).json({ message: "Your seller account is awaiting admin approval." });
  const { name, description, category, price, stock, imageUrl } = req.body;
  if (!name || !category || Number(price) < 0 || !Number.isFinite(Number(price))) return res.status(400).json({ message: "Valid name, category and price are required." });
  const product = await Product.create({ seller: req.user._id, name, description, category, price: Number(price), stock: Number(stock || 0), imageUrl });
  res.status(201).json({ product, message: "Product submitted for admin approval." });
}
export async function updateProduct(req, res) {
  const product = await Product.findOne({ _id: req.params.id, seller: req.user._id });
  if (!product) return res.status(404).json({ message: "Product not found." });
  const fields = ["name", "description", "category", "price", "stock", "imageUrl"];
  fields.forEach(k => { if (req.body[k] !== undefined) product[k] = req.body[k]; });
  product.status = "pending";
  await product.save();
  res.json({ product, message: "Changes saved; product returned to moderation." });
}
export async function deactivateProduct(req, res) {
  const product = await Product.findOneAndUpdate({ _id: req.params.id, seller: req.user._id }, { isActive: false }, { new: true });
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json({ message: "Product deactivated." });
}
export async function sellerOrders(req, res) {
  const orders = await Order.find({ "items.seller": req.user._id }).populate("customer", "name email").sort({ createdAt: -1 });
  res.json({ orders });
}
export async function updateSellerOrder(req, res) {
  const order = await Order.findOne({ _id: req.params.id, "items.seller": req.user._id });
  if (!order) return res.status(404).json({ message: "Order not found." });
  const allowed = ["confirmed", "packed", "shipped", "delivered"];
  if (!allowed.includes(req.body.status)) return res.status(400).json({ message: "Invalid status." });
  order.status = req.body.status;
  await order.save();
  res.json({ order });
}
