import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import {
  parseCV,
  completeOnboarding,
  getOnboardingData,
  updateMarketView,
  updateGoalsAndMomentum,
  updateProfileParseCV,
  updateResumeData,
  updateWorkStyle,
  updateOnboardingStep,
} from "../controllers/onboarding.controller.js";
import { upload } from "../utils/multer.js";
import { cvFileValidator } from "../validators/cvFile.validator.js";
import { validate } from "../middleware/validator.js";
import { onboardingSchema, updateOnboardingStepSchema } from "../validators/onboarding.validator.js";
import { marketViewSchema, updateGoalsAndMomentumSchema, workStyleSchema } from "../validators/careerBlueprint.validator.js";
import { updateResumeSchema } from "../validators/resume.validator.js";
import { subscriptionMiddleware } from "../middleware/subscription.middleware.js";
const router = express.Router();

router.post("/parse-cv", protect, upload.single("cv"), cvFileValidator, parseCV);
router.post("/completed", protect, validate(onboardingSchema), completeOnboarding);
router.get("/data", protect, getOnboardingData);

router.post("/update-profile-parse-cv", protect, subscriptionMiddleware, upload.single("cv"), cvFileValidator, updateProfileParseCV);
router.patch("/market-view", protect, subscriptionMiddleware, validate(marketViewSchema), updateMarketView);
router.patch("/goals", protect, subscriptionMiddleware, validate(updateGoalsAndMomentumSchema), updateGoalsAndMomentum);
router.patch("/resume", protect, subscriptionMiddleware, validate(updateResumeSchema), updateResumeData);
router.patch("/work-style", protect, subscriptionMiddleware, validate(workStyleSchema), updateWorkStyle);
router.patch("/step", protect, validate(updateOnboardingStepSchema), updateOnboardingStep);

export default router;
