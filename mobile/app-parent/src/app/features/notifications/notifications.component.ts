import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Observable } from 'rxjs';
import { NotificationService } from '../../core/services/notification.service';
import { Notification } from '../../core/models';

@Component({
  selector: 'app-notifications',
  templateUrl: './notifications.component.html',
  styleUrls: ['./notifications.component.css']
})
export class NotificationsComponent implements OnInit {
  notifications$: Observable<Notification[]>;
  unreadCount$: Observable<number>;

  constructor(
    private notificationService: NotificationService,
    private routerExtensions: RouterExtensions
  ) {
    this.notifications$ = this.notificationService.getNotifications();
    this.unreadCount$ = this.notificationService.getUnreadCount();
  }

  ngOnInit(): void {}

  onBack(): void {
    this.routerExtensions.back();
  }

  onMarkAllAsRead(): void {
    this.notificationService.markAllAsRead();
  }

  onNotificationTap(notif: Notification): void {
    if (!notif.read) {
      this.notificationService.markAsRead(notif.id);
    }
  }

  onDelete(id: string): void {
    this.notificationService.deleteNotification(id);
  }

  getNotifStyle(type: string) {
    const map: any = {
      INFO: { bg: '#1e293b', color: '#60a5fa', label: 'INFO' },
      WARNING: { bg: '#451a03', color: '#fbbf24', label: 'AVERT.' },
      ALERT: { bg: '#450a0a', color: '#f87171', label: 'ALERTE' },
      LOW_BATTERY: { bg: '#431407', color: '#fb923c', label: 'BATT.' },
      PHONE_OFF: { bg: '#0f172a', color: '#94a3b8', label: 'HORS LIGNE' },
      ENTER_ZONE: { bg: '#064e3b', color: '#4ade80', label: 'ENTRÉE' },
      EXIT_ZONE: { bg: '#450a0a', color: '#f87171', label: 'SORTIE' },
    };
    return map[type] || map['INFO'];
  }
}
