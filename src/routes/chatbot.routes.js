import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { getUserMessages } from "../controllers/chatbot.controller.js";

const router = express.Router();

router.get("/messages", protect, getUserMessages);

export default router;
