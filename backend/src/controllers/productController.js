import Product from "../models/Product.js";

export async function listProducts(req, res) {
  const { q, category } = req.query;
  const filter = { status: "approved", isActive: true, stock: { $gt: 0 } };
  if (category) filter.category = category;
  if (q) filter.$text = { $search: q };
  const products = await Product.find(filter).populate("seller", "name").sort({ createdAt: -1 }).limit(100);
  res.json({ products });
}
export async function getProduct(req, res) {
  const product = await Product.findOne({ _id: req.params.id, status: "approved", isActive: true }).populate("seller", "name");
  if (!product) return res.status(404).json({ message: "Product not found." });
  res.json({ product });
}
