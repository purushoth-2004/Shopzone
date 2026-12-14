import Product from "../models/Product.js";
import Order from "../models/Order.js";

export async function placeOrder(req, res) {
  const { items, shippingAddress } = req.body;
  if (!Array.isArray(items) || !items.length || !shippingAddress?.trim())
    return res.status(400).json({ message: "Cart items and shipping address are required." });
  const orderItems = [];
  let totalAmount = 0;
  for (const item of items) {
    const product = await Product.findOne({ _id: item.productId, status: "approved", isActive: true });
    const quantity = Number(item.quantity);
    if (!product || !Number.isInteger(quantity) || quantity < 1 || product.stock < quantity)
      return res.status(400).json({ message: `Product unavailable or insufficient stock: ${product?.name || "item"}` });
    product.stock -= quantity;
    await product.save();
    orderItems.push({ product: product._id, seller: product.seller, name: product.name, imageUrl: product.imageUrl, quantity, unitPrice: product.price });
    totalAmount += product.price * quantity;
  }
  const order = await Order.create({ customer: req.user._id, items: orderItems, totalAmount, shippingAddress });
  res.status(201).json({ order, message: "Order placed successfully (Cash on Delivery)." });
}
export async function myOrders(req, res) {
  res.json({ orders: await Order.find({ customer: req.user._id }).sort({ createdAt: -1 }) });
}
