import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { generateCareerRoadmap, getCareerRoadmapData, updateRoadmapMilestoneStatus, acknowledgePromotion } from "../controllers/careerRoadmap.controller.js";

const router = express.Router();

router.post("/generate", protect, generateCareerRoadmap);
router.get("/latest", protect, getCareerRoadmapData);
router.patch("/update-milestone/:goalId/:milestoneId", protect, updateRoadmapMilestoneStatus);
router.patch("/acknowledge-promotion", protect, acknowledgePromotion);

export default router;
