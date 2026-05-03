export type NotificationType =
  | 'INFO'
  | 'WARNING'
  | 'ALERT'
  | 'LOW_BATTERY'
  | 'PHONE_OFF'
  | 'OUT_OF_CIRCLE'
  | 'ENTER_ZONE'
  | 'EXIT_ZONE'
  | 'SPEED_ALERT';

export interface Notification {
  id: string;
  type: NotificationType;
  message: string;
  read: boolean;
  createdAt: string;
  updatedAt: string;
  deviceIds?: string[];
}

export interface NotificationStatistics {
  totalNotifications: number;
  unreadNotifications: number;
  readNotifications: number;
  notificationsByType: Record<NotificationType, number>;
  unreadPercentage: number;
}
