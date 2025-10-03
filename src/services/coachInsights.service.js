import prisma from "../lib/prisma.js";

export const getAllUsersWithMessages = async () => {
  const users = await prisma.user.findMany({
    where: {
      Message: {
        some: {}, // Only users who have at least one message
      },
    },
    select: {
      id: true, // Only get user ID
      Message: {
        orderBy: {
          created_at: "asc", // Sort messages
        },
        select: {
          role: true,
          content: true,
          created_at: true,
        },
      },
    },
  });

  return users;
};

export const saveUserInsights = async (userId, insights) => {
  const savedInsights = await prisma.aICoachInsights.upsert({
    where: {
      user_id: userId,
    },
    update: {
      insights: insights,
      updated_at: new Date(),
    },
    create: {
      user_id: userId,
      insights: insights,
    },
  });

  return savedInsights;
};

export const getUserInsights = async (userId) => {
  const insights = await prisma.aICoachInsights.findUnique({
    where: {
      user_id: userId,
    },
  });

  return insights;
};

export const updateGoalGenerated = async (userId, updatedInsights) => {
  const savedInsights = await prisma.aICoachInsights.update({
    where: {
      user_id: userId,
    },
    data: {
      insights: updatedInsights,
      updated_at: new Date(),
    },
  });

  return savedInsights;
};
