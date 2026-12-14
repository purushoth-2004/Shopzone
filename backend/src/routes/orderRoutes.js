import { Router } from "express";
import { protect, allow } from "../middleware/auth.js";
import { placeOrder, myOrders } from "../controllers/orderController.js";
const router = Router();
router.use(protect, allow("customer"));
router.post("/", placeOrder);
router.get("/mine", myOrders);
export default router;
