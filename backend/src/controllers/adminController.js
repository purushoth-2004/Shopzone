import User from "../models/User.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";

export async function overview(req, res) {
  const [users, sellers, products, orders, revenue] = await Promise.all([
    User.countDocuments(), User.countDocuments({ role: "seller" }), Product.countDocuments(), Order.countDocuments(),
    Order.aggregate([{ $match: { status: { $ne: "cancelled" } } }, { $group: { _id: null, total: { $sum: "$totalAmount" } } }])
  ]);
  res.json({ stats: { users, sellers, products, orders, revenue: revenue[0]?.total || 0 } });
}
export async function listSellers(req, res) {
  res.json({ sellers: await User.find({ role: "seller" }).select("name email sellerStatus createdAt").sort({ createdAt: -1 }) });
}
export async function setSellerStatus(req, res) {
  const { status } = req.body;
  if (!["approved", "rejected", "pending"].includes(status)) return res.status(400).json({ message: "Invalid seller status." });
  const seller = await User.findOneAndUpdate({ _id: req.params.id, role: "seller" }, { sellerStatus: status }, { new: true }).select("name email sellerStatus");
  if (!seller) return res.status(404).json({ message: "Seller not found." });
  res.json({ seller });
}
export async function listAdminProducts(req, res) {
  res.json({ products: await Product.find().populate("seller", "name email").sort({ createdAt: -1 }) });
}
export async function moderateProduct(req, res) {
  const { status } = req.body;
  if (!["approved", "rejected", "pending"].includes(status)) return res.status(400).json({ message: "Invalid product status." });
  const product = await Product.findByIdAndUpdate(req.params.id, { status }, { new: true }).populate("seller", "name");
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json({ product });
}
export async function listAllOrders(req, res) {
  res.json({ orders: await Order.find().populate("customer", "name email").sort({ createdAt: -1 }) });
}
