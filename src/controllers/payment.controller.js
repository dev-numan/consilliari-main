import Stripe from "stripe";
import dotenv from "dotenv";
import { catchAsync } from "../utils/error.js";
import { createError } from "../utils/createError.js";
import { findSubscriptionByUserId } from "../services/payment.service.js";
import { findUserById } from "../services/auth.service.js";

dotenv.config();
const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);

export const createCheckoutSession = catchAsync(async (req, res, next) => {
  const { stripeProductId, stripePriceId, planId } = req.body;
  console.log("plan id here", planId);
  const user = await findUserById(req.user.id);
  console.log("user", user);
  const session = await stripe.checkout.sessions.create({
    mode: "subscription",
    payment_method_types: ["card"],
    ...(user.stripeCustomerId && { customer: user.stripeCustomerId }),
    line_items: [
      {
        price: stripePriceId,
        quantity: 1,
      },
    ],
    allow_promotion_codes: true,
    success_url: `${process.env.CLIENT_URL}/payment/success?session_id={CHECKOUT_SESSION_ID}`,
    cancel_url: `${process.env.CLIENT_URL}/payment/error?canceled=true`,
    metadata: {
      userId: req.user.id,
      stripeProductId: stripeProductId,
      stripePriceId: stripePriceId,
      planId: planId,
    },
  });

  res.json({
    success: true,
    url: session.url,
  });
});

export const getUserSubscriptionPackage = catchAsync(async (req, res, next) => {
  const userId = req.user.id;
  const subscription = await findSubscriptionByUserId(userId);

  res.json({
    success: true,
    data: {
      subscription: subscription,
    },
  });
});

export const createCustomerPortalSession = catchAsync(async (req, res, next) => {
  const userId = req.user.id;

  try {
    const user = await findUserById(userId);

    if (!user?.stripeCustomerId) {
      return next(createError(400, "Stripe customer ID not found."));
    }

    const session = await stripe.billingPortal.sessions.create({
      customer: user.stripeCustomerId,
      return_url: `${process.env.CLIENT_URL}`,
    });

    res.json({ success: true, url: session.url });
  } catch (error) {
    console.error("Stripe portal error:", error);
    next(createError(500, "Could not create portal session"));
  }
});
