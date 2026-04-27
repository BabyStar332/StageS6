import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { 
  Notification, 
  NotificationType, 
  NotificationStatistics, 
  DailyNotificationStats, 
  ReadPercentageByType,
  TopNotification,
  MostNotifiedDevice,
  UnreadNotificationSummary,
  NotificationFilter,
  NotificationRequest
} from '@app/core/models/notification.model';
import { PageResponse } from '@app/core/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = `${environment.apiUrl}/notifications`;

  constructor(private http: HttpClient) {}

  // ========== CRUD ==========

  createNotification(notification: NotificationRequest): Observable<Notification> {
    return this.http.post<Notification>(this.apiUrl, notification);
  }

  createNotificationForDevice(deviceId: string, message: string, type: NotificationType): Observable<Notification> {
    const params = new HttpParams().set('message', message).set('type', type);
    return this.http.post<Notification>(`${this.apiUrl}/device/${deviceId}`, null, { params });
  }

  createNotificationForDevices(deviceIds: string[], message: string, type: NotificationType): Observable<Notification> {
    const params = new HttpParams().set('message', message).set('type', type);
    return this.http.post<Notification>(`${this.apiUrl}/devices`, deviceIds, { params });
  }

  createNotificationForUserDevices(userId: string, message: string, type: NotificationType): Observable<Notification> {
    const params = new HttpParams().set('message', message).set('type', type);
    return this.http.post<Notification>(`${this.apiUrl}/user/${userId}`, null, { params });
  }

  createNotificationIfNotDuplicate(message: string, type: NotificationType, deviceId: string, hoursWindow?: number): Observable<Notification> {
    let params = new HttpParams().set('message', message).set('type', type).set('deviceId', deviceId);
    if (hoursWindow) params = params.set('hoursWindow', hoursWindow);
    return this.http.post<Notification>(`${this.apiUrl}/deduplicate`, null, { params });
  }

  getNotificationById(id: string): Observable<Notification> {
    return this.http.get<Notification>(`${this.apiUrl}/${id}`);
  }

  updateNotification(id: string, notification: Partial<Notification>): Observable<Notification> {
    return this.http.put<Notification>(`${this.apiUrl}/${id}`, notification);
  }

  deleteNotification(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  deleteNotificationsByType(type: NotificationType): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/type/${type}`);
  }

  // ========== Gestion de la lecture ==========

  markAsRead(id: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/${id}/read`, null);
  }

  markAllAsRead(): Observable<number> {
    return this.http.patch<number>(`${this.apiUrl}/read/all`, null);
  }

  markAsReadByType(type: NotificationType): Observable<number> {
    return this.http.patch<number>(`${this.apiUrl}/read/type/${type}`, null);
  }

  markAllAsReadForDevice(deviceId: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/read/device/${deviceId}`, null);
  }

  // ========== Recherches ==========

  getUnreadNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/unread`);
  }

  getReadNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/read`);
  }

  getNotificationsByType(type: NotificationType): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/type/${type}`);
  }

  getNotificationsByTypePaged(type: NotificationType, page: number, size: number): Observable<PageResponse<Notification>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<Notification>>(`${this.apiUrl}/type/${type}/paged`, { params });
  }

  getUnreadNotificationsByType(type: NotificationType): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/type/${type}/unread`);
  }

  searchNotificationsByKeyword(keyword: string): Observable<Notification[]> {
    const params = new HttpParams().set('keyword', keyword);
    return this.http.get<Notification[]>(`${this.apiUrl}/search`, { params });
  }

  countUnreadNotifications(): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/count/unread`);
  }

  countUnreadNotificationsByType(type: NotificationType): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/type/${type}/count/unread`);
  }

  // ========== Recherches par appareil ==========

  getNotificationsByDeviceId(deviceId: string): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/device/${deviceId}`);
  }

  getNotificationsByDeviceIdPaged(deviceId: string, page: number, size: number): Observable<PageResponse<Notification>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<Notification>>(`${this.apiUrl}/device/${deviceId}/paged`, { params });
  }

  getUnreadNotificationsByDeviceId(deviceId: string): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/device/${deviceId}/unread`);
  }

  getNotificationsByDeviceIdAndType(deviceId: string, type: NotificationType): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/device/${deviceId}/type/${type}`);
  }

  countNotificationsByDeviceId(deviceId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/device/${deviceId}/count`);
  }

  countUnreadNotificationsByDeviceId(deviceId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/device/${deviceId}/count/unread`);
  }

  hasUnreadNotifications(deviceId: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/device/${deviceId}/has-unread`);
  }

  getCommonNotifications(deviceIds: string[]): Observable<Notification[]> {
    return this.http.post<Notification[]>(`${this.apiUrl}/common`, deviceIds);
  }

  // ========== Recherches temporelles ==========

  getNotificationsBetweenDates(startDate: string, endDate: string): Observable<Notification[]> {
    const params = new HttpParams().set('startDate', startDate).set('endDate', endDate);
    return this.http.get<Notification[]>(`${this.apiUrl}/between`, { params });
  }

  getRecentNotifications(days: number = 7): Observable<Notification[]> {
    const params = new HttpParams().set('days', days);
    return this.http.get<Notification[]>(`${this.apiUrl}/recent`, { params });
  }

  getTop10RecentNotifications(): Observable<Notification[]> {
    return this.http.get<Notification[]>(`${this.apiUrl}/top10`);
  }

  getUrgentUnreadNotifications(hoursThreshold: number = 24): Observable<Notification[]> {
    const params = new HttpParams().set('hoursThreshold', hoursThreshold);
    return this.http.get<Notification[]>(`${this.apiUrl}/urgent`, { params });
  }

  // ========== Gestion des associations ==========

  addDeviceToNotification(notificationId: string, deviceId: string): Observable<void> {
    return this.http.post<void>(`${this.apiUrl}/${notificationId}/device/${deviceId}`, null);
  }

  removeDeviceFromNotification(notificationId: string, deviceId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${notificationId}/device/${deviceId}`);
  }

  deleteAllAssociationsByDeviceId(deviceId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/device/${deviceId}/associations`);
  }

  isNotificationAssociatedWithDevice(notificationId: string, deviceId: string): Observable<boolean> {
    return this.http.get<boolean>(`${this.apiUrl}/${notificationId}/device/${deviceId}/associated`);
  }

  getDeviceIdsByNotificationId(notificationId: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/${notificationId}/devices`);
  }

  // ========== Maintenance ==========

  deleteOldNotifications(retentionDays: number = 30): Observable<number> {
    const params = new HttpParams().set('retentionDays', retentionDays);
    return this.http.delete<number>(`${this.apiUrl}/cleanup/old`, { params });
  }

  deleteReadNotificationsByType(type: NotificationType): Observable<number> {
    return this.http.delete<number>(`${this.apiUrl}/cleanup/read/${type}`);
  }

  archiveOldNotifications(retentionDays: number = 90): Observable<number> {
    const params = new HttpParams().set('retentionDays', retentionDays);
    return this.http.post<number>(`${this.apiUrl}/archive`, null, { params });
  }

  cleanupDuplicateNotifications(hoursWindow: number = 24): Observable<number> {
    const params = new HttpParams().set('hoursWindow', hoursWindow);
    return this.http.delete<number>(`${this.apiUrl}/cleanup/duplicates`, { params });
  }

  // ========== Statistiques ==========

  getNotificationCountByType(): Observable<Record<NotificationType, number>> {
    return this.http.get<Record<NotificationType, number>>(`${this.apiUrl}/statistics/by-type`);
  }

  // CORRECTION: Remplacer Record<boolean, number> par une interface ou Record<string, number>
  getReadStatusStats(): Observable<{ read: number; unread: number }> {
    return this.http.get<{ read: number; unread: number }>(`${this.apiUrl}/statistics/by-read-status`);
  }

  getDailyStats(startDate: string, endDate: string): Observable<DailyNotificationStats[]> {
    const params = new HttpParams().set('startDate', startDate).set('endDate', endDate);
    return this.http.get<DailyNotificationStats[]>(`${this.apiUrl}/statistics/daily`, { params });
  }

  getReadPercentageByType(): Observable<ReadPercentageByType[]> {
    return this.http.get<ReadPercentageByType[]>(`${this.apiUrl}/statistics/read-percentage`);
  }

  getMostNotifiedDevice(): Observable<MostNotifiedDevice> {
    return this.http.get<MostNotifiedDevice>(`${this.apiUrl}/statistics/most-notified-device`);
  }

  getTopNotifications(limit: number = 10): Observable<TopNotification[]> {
    const params = new HttpParams().set('limit', limit);
    return this.http.get<TopNotification[]>(`${this.apiUrl}/statistics/top-notifications`, { params });
  }

  getUnreadNotificationSummaries(): Observable<UnreadNotificationSummary[]> {
    return this.http.get<UnreadNotificationSummary[]>(`${this.apiUrl}/statistics/unread-summaries`);
  }

  getCompleteStatistics(): Observable<NotificationStatistics> {
    return this.http.get<NotificationStatistics>(`${this.apiUrl}/statistics/complete`);
  }

  // ========== Prévention des doublons ==========

  existsSimilarRecentNotification(message: string, type: NotificationType, hoursWindow: number = 24): Observable<boolean> {
    const params = new HttpParams().set('message', message).set('type', type).set('hoursWindow', hoursWindow);
    return this.http.get<boolean>(`${this.apiUrl}/exists-similar`, { params });
  }
}