import prisma from "../lib/prisma.js";

export const getNotificationsByUserId = async (userId, limit = 50) => {
  const notifications = await prisma.notification.findMany({
    where: { user_id: userId },
    orderBy: { created_at: "desc" },
    take: limit,
  });
  return notifications;
};

export const getUnreadNotificationCount = async (userId) => {
  const count = await prisma.notification.count({
    where: {
      user_id: userId,
      read: false,
    },
  });
  return count;
};

export const markAllNotificationsAsRead = async (userId) => {
  const result = await prisma.notification.updateMany({
    where: {
      user_id: userId,
      read: false,
    },
    data: { read: true },
  });
  return result;
};
