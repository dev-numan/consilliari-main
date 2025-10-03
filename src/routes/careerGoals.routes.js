import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  generateCareerGoals,
  getCareerGoalsData,
  updateMilestoneStatus,
  completeGoal,
  createSingleGoal,
} from "../controllers/careerGoals.controller.js";
import { createGoalSchema } from "../validators/goal.validator.js";
import { validate } from "../middleware/validator.js";
const router = express.Router();

router.post("/generate", protect, generateCareerGoals);
router.get("/latest", protect, getCareerGoalsData);
router.patch("/update-milestone/:goalId/:milestoneId", protect, updateMilestoneStatus);
router.patch("/complete-goal/:goalId", protect, completeGoal);
router.post("/single-goal", protect, validate(createGoalSchema), createSingleGoal);

export default router;
