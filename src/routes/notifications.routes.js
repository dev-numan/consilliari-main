import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getAllNotifications, markAllNotificationsRead, getUnreadCount } from "../controllers/notification.controller.js";

const router = express.Router();

router.get("/latest", protect, getAllNotifications);
router.get("/unread-count", protect, getUnreadCount);
router.patch("/mark-all-read", protect, markAllNotificationsRead);

export default router;
