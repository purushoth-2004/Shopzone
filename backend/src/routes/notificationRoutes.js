import { Router } from "express";
import { protect } from "../middleware/auth.js";
import { myNotifications, markAsRead, markAllAsRead } from "../controllers/notificationController.js";

const router = Router();
router.use(protect);
router.get("/", myNotifications);
router.patch("/read-all", markAllAsRead);
router.patch("/:id/read", markAsRead);
export default router;
