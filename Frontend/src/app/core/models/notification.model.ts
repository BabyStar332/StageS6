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

export interface NotificationRequest {
  message: string;
  type: NotificationType;
  deviceIds?: string[];
  userId?: string;
}

export interface NotificationStatistics {
  totalNotifications: number;
  unreadNotifications: number;
  readNotifications: number;
  notificationsByType: Record<NotificationType, number>;
  unreadPercentage: number;
}

export interface DailyNotificationStats {
  date: string;
  totalCount: number;
  readCount: number;
  unreadCount: number;
  readPercentage: number;
}

export interface ReadPercentageByType {
  type: NotificationType;
  totalNotifications: number;
  readCount: number;
  readPercentage: number;
}

export interface TopNotification {
  type: NotificationType;
  message: string;
  occurrenceCount: number;
}

export interface MostNotifiedDevice {
  deviceId: string;
  deviceName: string;
  notificationCount: number;
}

export interface UnreadNotificationSummary {
  id: string;
  message: string;
  type: NotificationType;
  isRead: boolean;
}

export interface NotificationFilter {
  type?: NotificationType;
  read?: boolean;
  startDate?: string;
  endDate?: string;
  deviceId?: string;
}