import express from "express";
import { protect } from "../middleware/auth.middleware.js";
import { validate } from "../middleware/validator.js";
import { createSubscriptionSchema } from "../validators/payment.validators.js";
import { createCheckoutSession, getUserSubscriptionPackage, createCustomerPortalSession } from "../controllers/payment.controller.js";
const router = express.Router();

router.post("/subscribe", protect, validate(createSubscriptionSchema), createCheckoutSession);
router.get("/subscription", protect, getUserSubscriptionPackage);
router.post("/customer-portal", protect, createCustomerPortalSession);
export default router;
