import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validator.js";
import { generateCoachInsights, getUserCoachInsights, updateGoalAsGenerated } from "../controllers/coachInsights.controller.js";
import { markGoalGeneratedSchema } from "../validators/goal.validator.js";

const router = express.Router();

router.post("/generate", generateCoachInsights);
router.get("/my-insights", protect, getUserCoachInsights);
router.patch("/goal/mark-generated", protect, validate(markGoalGeneratedSchema), updateGoalAsGenerated);

export default router;
