import { catchAsync } from "../utils/error.js";
import { getNotificationsByUserId, getUnreadNotificationCount, markAllNotificationsAsRead } from "../services/notification.service.js";
import { notificationsResponseDto } from "../dtos/notification.dto.js";

export const getAllNotifications = catchAsync(async (req, res) => {
  const userId = req.user.id;
  const { limit = 50 } = req.query;

  const [notifications, unreadCount] = await Promise.all([getNotificationsByUserId(userId, parseInt(limit)), getUnreadNotificationCount(userId)]);

  res.status(200).json({
    success: true,
    data: notificationsResponseDto(notifications, unreadCount, notifications.length),
  });
});

export const getUnreadCount = catchAsync(async (req, res) => {
  const userId = req.user.id;

  const unreadCount = await getUnreadNotificationCount(userId);

  res.status(200).json({
    success: true,
    data: {
      unreadCount,
    },
  });
});

export const markAllNotificationsRead = catchAsync(async (req, res) => {
  const userId = req.user.id;

  const result = await markAllNotificationsAsRead(userId);

  res.status(200).json({
    success: true,
    message: `${result.count} notifications marked as read`,
    data: { updatedCount: result.count },
  });
});
