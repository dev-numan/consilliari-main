import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { updateSalaryTabLastAccessed, updateGoalsTabLastAccessed, updateRoadmapTabLastAccessed } from "../controllers/emailNotification.controller.js";

const router = express.Router();

router.patch("/salary-tab-accessed", protect, updateSalaryTabLastAccessed);
router.patch("/goals-tab-accessed", protect, updateGoalsTabLastAccessed);
router.patch("/roadmap-tab-accessed", protect, updateRoadmapTabLastAccessed);

export default router;
