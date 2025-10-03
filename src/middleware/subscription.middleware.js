import { createError } from "../utils/createError.js";
import { catchAsync } from "../utils/error.js";
import { findSubscriptionByUserId } from "../services/payment.service.js";

export const subscriptionMiddleware = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const subscription = await findSubscriptionByUserId(userId);
  console.log("Subscription", subscription);
  if (!subscription || subscription.status !== "active" || subscription.plan.name == "Free") {
    return next(createError(403, "Premium Subscription required to access this feature"));
  }

  req.subscription = subscription;
  next();
});
