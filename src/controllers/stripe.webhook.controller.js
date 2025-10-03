import { completeUserSubscription, downgradeToFreePlan, updateUserSubscription } from "../services/payment.service.js";
import { updateUserStripeCustomerId } from "../services/payment.service.js";
import Stripe from "stripe";

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY);
export const stripeWebhook = async (req, res) => {
  const sig = req.headers["stripe-signature"];
  const endpointSecret = process.env.STRIPE_WEBHOOK_SECRET;

  let event;

  try {
    event = stripe.webhooks.constructEvent(req.body, sig, endpointSecret);
  } catch (err) {
    console.error("❌ Invalid signature:", err.message);
    return res.status(400).send(`Webhook Error: ${err.message}`);
  }

  const eventType = event.type;
  const data = event.data.object;
  switch (eventType) {
    case "checkout.session.completed": {
      const session = data;
      const userId = session.metadata?.userId;
      const planId = session.metadata?.planId;
      const paymentStatus = session?.status;
      const stripeCustomerId = session.customer;
      const stripeSubscriptionId = session.subscription;

      await Promise.all([updateUserStripeCustomerId(userId, stripeCustomerId), completeUserSubscription(userId, planId, paymentStatus, stripeSubscriptionId)]);

      console.log("✅ Checkout session completed:", session);
      break;
    }

    case "customer.subscription.deleted": {
      const subscription = data;
      const stripeCustomerId = subscription.customer;

      await downgradeToFreePlan(stripeCustomerId);
      console.log("🛑 Subscription cancelled:", subscription.id);
      break;
    }

    case "customer.subscription.updated": {
      const subscription = data;
      const stripeCustomerId = subscription.customer;
      const priceId = subscription.items?.data[0]?.price?.id || null;
      const status = subscription.status;
      const stripeSubscriptionId = subscription.id;

      await updateUserSubscription(stripeCustomerId, priceId, status, stripeSubscriptionId);

      console.log("🔄 Subscription updated:", subscription.id);
      break;
    }

    default:
      console.log(`Unhandled event type: ${eventType}`);
  }

  res.status(200).json({ received: true });
};
