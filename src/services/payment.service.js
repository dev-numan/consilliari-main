import prisma from "../lib/prisma.js";

export const createFreePlanSubscription = async (userId) => {
  // Check if user already has a subscription
  const existingSubscription = await prisma.subscription.findUnique({
    where: {
      user_id: userId,
    },
  });
  if (existingSubscription) {
    return;
  }
  const freePlan = await prisma.plan.findFirst({
    where: {
      type: "Free",
    },
  });

  // Create free plan subscription
  const subscription = await prisma.subscription.create({
    data: {
      user_id: userId,
      plan_id: freePlan.id,
      status: "active",
      stripe_status: "active",
      stripe_subscription_id: "",
    },
  });

  return subscription;
};

export const findSubscriptionByUserId = async (userId) => {
  const subscription = await prisma.subscription.findUnique({
    where: { user_id: userId },
    include: {
      plan: true,
    },
  });
  return subscription;
};

export const isAllowCareerRoadmap = async (userId) => {
  const subscription = await prisma.subscription.findUnique({
    where: { user_id: userId },
    include: {
      plan: true,
    },
  });

  if (!subscription || subscription.status !== "active") {
    return false;
  }

  return subscription.plan.careerRoadmapGeneration || false;
};

export const isAllowSalaryNegotiationStrategy = async (userId) => {
  const subscription = await prisma.subscription.findUnique({
    where: { user_id: userId },
    include: {
      plan: true,
    },
  });

  if (!subscription || subscription.status !== "active") {
    return false;
  }

  return subscription.plan.salaryNegotationStrategy || false;
};

export const isAllowResumeStrengthWeakness = async (userId) => {
  const subscription = await prisma.subscription.findUnique({
    where: { user_id: userId },
    include: {
      plan: true,
    },
  });

  if (!subscription || subscription.status !== "active") {
    return false;
  }

  return subscription.plan.resumeStrengthWeakness || false;
};

export const isAllowCOS = async (userId) => {
  const subscription = await prisma.subscription.findUnique({
    where: { user_id: userId },
    include: {
      plan: true,
    },
  });

  if (!subscription || subscription.status !== "active") {
    return false;
  }
  console.log("check if", subscription);
  return subscription.plan.COS || false;
};

export const isAllowUpdateProfile = async (userId) => {
  const subscription = await prisma.subscription.findUnique({
    where: { user_id: userId },
    include: {
      plan: true,
    },
  });

  if (!subscription || subscription.status !== "active") {
    return false;
  }

  return subscription.plan.updateProfile || false;
};

export const isAllowCareerGoals = async (userId) => {
  const subscription = await prisma.subscription.findUnique({
    where: { user_id: userId },
    include: {
      plan: true,
    },
  });

  if (!subscription || subscription.status !== "active") {
    return false;
  }

  return subscription.plan.isCareerGoals || false;
};

export const updateUserStripeCustomerId = async (userId, stripeCustomerId) => {
  const updatedUser = await prisma.user.update({
    where: { id: userId },
    data: { stripeCustomerId },
  });
  return updatedUser;
};

export const completeUserSubscription = async (userId, planId, stripeStatus, stripeSubscriptionId) => {
  console.log("user id", userId);
  const updatedSubscription = await prisma.subscription.update({
    where: { user_id: userId },
    data: {
      plan_id: planId,
      stripe_status: stripeStatus,
      status: "active",
      stripe_subscription_id: stripeSubscriptionId,
    },
  });
  console.log("updated subscription", updatedSubscription);
  return updatedSubscription;
};

export const downgradeToFreePlan = async (stripeCustomerId) => {
  const user = await prisma.user.findUnique({
    where: { stripeCustomerId },
  });
  if (!user) {
    throw new Error(`User not found for Stripe customer ID: ${stripeCustomerId}`);
  }
  const freePlan = await prisma.plan.findFirst({
    where: { type: "Free" },
  });

  if (!freePlan) {
    throw new Error(`Free plan not found in db`);
  }

  const updatedSubscription = await prisma.subscription.update({
    where: { user_id: user.id },
    data: {
      plan_id: freePlan.id,
      stripe_status: "active",
      status: "active",
      stripe_subscription_id: "",
    },
  });

  return updatedSubscription;
};

export const updateUserSubscription = async (stripeCustomerId, stripePriceId, subscriptionStatus, stripeSubscriptionId) => {
  const user = await prisma.user.findUnique({
    where: { stripeCustomerId },
  });

  if (!user) {
    throw new Error(`User not found for Stripe customer ID: ${stripeCustomerId}`);
  }

  const plan = await prisma.plan.findFirst({
    where: { stripePriceId },
  });

  if (!plan) {
    throw new Error(`Plan not found for Stripe price ID: ${stripePriceId}`);
  }

  const updatedSubscription = await prisma.subscription.update({
    where: { user_id: user.id },
    data: {
      plan_id: plan.id,
      stripe_status: subscriptionStatus,
      status: "active",
      stripe_subscription_id: stripeSubscriptionId,
    },
  });

  return updatedSubscription;
};

export const decreaseUserRemainingMessages = async (userId) => {
  await prisma.user.update({
    where: { id: userId },
    data: {
      remaining_messages: {
        decrement: 1,
      },
    },
  });
};

export const getUserRemainingMessages = async (userId) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: { remaining_messages: true },
  });

  return user?.remaining_messages || 0;
};
