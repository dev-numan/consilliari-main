export const notificationDto = (notification) => {
  return {
    id: notification.id,
    type: notification.type,
    data: notification.data,
    read: notification.read,
    created_at: notification.created_at,
    updated_at: notification.updated_at,
  };
};

export const notificationsResponseDto = (notifications, unreadCount, totalCount) => {
  return {
    notifications: notifications.map(notificationDto),
    unreadCount,
    totalCount,
  };
};
