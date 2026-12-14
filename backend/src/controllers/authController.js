import User from "../models/User.js";
import { createToken, safeUser } from "../utils/token.js";

export async function register(req, res) {
  const { name, email, password, role = "customer" } = req.body || {};
  if (!name?.trim() || !email?.trim() || typeof password !== "string" || password.length < 8)
    return res.status(400).json({ message: "Name, email and password (8+ characters) are required." });
  if (!["customer", "seller"].includes(role))
    return res.status(400).json({ message: "Invalid registration role." });
  const exists = await User.findOne({ email: email.toLowerCase() });
  if (exists) return res.status(409).json({ message: "Email is already registered." });
  const user = await User.create({ name: name.trim(), email: email.trim().toLowerCase(), password, role, sellerStatus: role === "seller" ? "pending" : "not-seller" });
  res.status(201).json({ token: createToken(user), user: safeUser(user), message: role === "seller" ? "Seller account created. Wait for admin approval." : "Account created." });
}
export async function login(req, res) {
  const { email, password } = req.body || {};
  if (!email?.trim() || typeof password !== "string" || !password) return res.status(400).json({ message: "Email and password are required." });
  const user = await User.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await user.comparePassword(password || ""))) return res.status(401).json({ message: "Incorrect email or password." });
  res.json({ token: createToken(user), user: safeUser(user) });
}
export async function me(req, res) { res.json({ user: safeUser(req.user) }); }
