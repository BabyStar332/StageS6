import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { NotificationService } from '@app/core/services/notification.service';
import { DeviceService } from '@app/core/services/device.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Notification, NotificationType } from '@app/core/models/notification.model';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-notification-detail',
  templateUrl: './notification-detail.component.html',
  styleUrls: ['./notification-detail.component.scss']
})
export class NotificationDetailComponent implements OnInit, OnDestroy {
  notification: Notification | null = null;
  devices: Map<string, Device> = new Map();
  isLoading = true;
  private subscriptions: Subscription[] = [];

  notificationTypes: Record<NotificationType, { label: string; icon: string; class: string }> = {
    'INFO': { label: 'Information', icon: 'ℹ️', class: 'info' },
    'WARNING': { label: 'Avertissement', icon: '⚠️', class: 'warning' },
    'ALERT': { label: 'Alerte', icon: '🚨', class: 'alert' },
    'LOW_BATTERY': { label: 'Batterie faible', icon: '🔋', class: 'low-battery' },
    'PHONE_OFF': { label: 'Téléphone éteint', icon: '📱', class: 'phone-off' },
    'OUT_OF_CIRCLE': { label: 'Hors zone', icon: '🌍', class: 'out-circle' },
    'ENTER_ZONE': { label: 'Entrée zone', icon: '📍', class: 'enter' },
    'EXIT_ZONE': { label: 'Sortie zone', icon: '🚪', class: 'exit' },
    'SPEED_ALERT': { label: 'Excès de vitesse', icon: '🏎️', class: 'speed' }
  };

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private notificationService: NotificationService,
    private deviceService: DeviceService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadNotification(id);
      this.loadDevices();
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadNotification(id: string): void {
    this.subscriptions.push(
      this.notificationService.getNotificationById(id).subscribe({
        next: (notification) => {
          this.notification = notification;
          
          if (!notification.read) {
            this.markAsRead(notification.id);
          }
          
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading notification:', error);
          this.loadingService.error('Notification non trouvée');
          this.router.navigate(['/notifications']);
        }
      })
    );
  }

  loadDevices(): void {
    this.subscriptions.push(
      this.deviceService.getAllDevices().subscribe({
        next: (devices) => {
          devices.forEach(device => {
            this.devices.set(device.id, device);
          });
        },
        error: (error) => {
          console.error('Error loading devices:', error);
        }
      })
    );
  }

  markAsRead(id: string): void {
    this.subscriptions.push(
      this.notificationService.markAsRead(id).subscribe({
        next: () => {
          if (this.notification) {
            this.notification.read = true;
          }
        },
        error: (error) => {
          console.error('Error marking as read:', error);
        }
      })
    );
  }

  markAsUnread(): void {
    // Note: API might not support marking as unread
    this.loadingService.info('Cette fonctionnalité n\'est pas encore disponible');
  }

  goBack(): void {
    this.router.navigate(['/notifications']);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString();
  }

  getDeviceNames(deviceIds?: string[]): string {
    if (!deviceIds || deviceIds.length === 0) return 'Tous les appareils';
    return deviceIds.map(id => this.devices.get(id)?.name || id.slice(0, 8)).join(', ');
  }

  getTypeInfo(): { label: string; icon: string; class: string } | null {
    if (!this.notification) return null;
    return this.notificationTypes[this.notification.type];
  }
}