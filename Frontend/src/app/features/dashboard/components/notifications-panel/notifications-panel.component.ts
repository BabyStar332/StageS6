import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { NotificationService } from '@app/core/services/notification.service';
import { Notification, NotificationType } from '@app/core/models/notification.model';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-notifications-panel',
  templateUrl: './notifications-panel.component.html',
  styleUrls: ['./notifications-panel.component.scss']
})
export class NotificationsPanelComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  isLoading = true;
  private subscriptions: Subscription[] = [];

  constructor(
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadNotifications();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadNotifications(): void {
    this.subscriptions.push(
      this.notificationService.getUnreadNotifications().subscribe({
        next: (notifications) => {
          this.notifications = notifications.slice(0, 5);
          this.isLoading = false;
        },
        error: () => {
          this.isLoading = false;
        }
      })
    );
  }

  markAsRead(id: string, event: Event): void {
    event.stopPropagation();
    this.subscriptions.push(
      this.notificationService.markAsRead(id).subscribe({
        next: () => {
          this.notifications = this.notifications.filter(n => n.id !== id);
        }
      })
    );
  }

  markAllAsRead(): void {
    this.subscriptions.push(
      this.notificationService.markAllAsRead().subscribe({
        next: () => {
          this.notifications = [];
        }
      })
    );
  }

  viewNotification(id: string): void {
    this.router.navigate(['/notifications/detail', id]);
  }

  viewAll(): void {
    this.router.navigate(['/notifications']);
  }

  getTypeIcon(type: NotificationType): string {
    const icons: Record<NotificationType, string> = {
      INFO: 'ℹ️',
      WARNING: '⚠️',
      ALERT: '🚨',
      LOW_BATTERY: '🔋',
      PHONE_OFF: '📱',
      OUT_OF_CIRCLE: '🌍',
      ENTER_ZONE: '📍',
      EXIT_ZONE: '🚪',
      SPEED_ALERT: '🏎️'
    };
    return icons[type] || '📢';
  }

  getTypeClass(type: NotificationType): string {
    const classes: Record<NotificationType, string> = {
      INFO: 'info',
      WARNING: 'warning',
      ALERT: 'alert',
      LOW_BATTERY: 'low-battery',
      PHONE_OFF: 'phone-off',
      OUT_OF_CIRCLE: 'out-circle',
      ENTER_ZONE: 'enter',
      EXIT_ZONE: 'exit',
      SPEED_ALERT: 'speed'
    };
    return classes[type] || 'info';
  }
}