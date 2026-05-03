import { Component, OnInit, OnDestroy, NgZone } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DeviceService } from '../../core/services/device.service';
import { NotificationService } from '../../core/services/notification.service';
import { AuthService } from '../../core/services/auth.service';
import { Device, Notification, DeviceStatistics, User } from '../../core/models';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.css']
})
export class DashboardComponent implements OnInit, OnDestroy {
  user: User | null = null;
  devices: Device[] = [];
  notifications: Notification[] = [];
  unreadCount: number = 0;
  stats: DeviceStatistics = {
    totalDevices: 0,
    onlineDevices: 0,
    offlineDevices: 0,
    lowBatteryDevices: 0,
    onlinePercentage: 0
  };
  today: string;
  isLoading: boolean = true;
  errorMessage: string = '';
  private destroy$ = new Subject<void>();

  constructor(
    private deviceService: DeviceService,
    private notificationService: NotificationService,
    private authService: AuthService,
    private routerExtensions: RouterExtensions,
    private ngZone: NgZone
  ) {
    this.today = new Date().toLocaleDateString('fr-FR', {
      weekday: 'long',
      day: 'numeric',
      month: 'long',
    });
  }

  ngOnInit(): void {
    // Récupérer l'utilisateur
    this.authService.currentUser$.pipe(takeUntil(this.destroy$)).subscribe(user => {
      this.user = user;
    });

    // Écouter les changements d'appareils
    this.deviceService.devices$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (devices) => {
        console.log('📱 Dashboard received devices:', devices.length);
        this.devices = devices;
        this.calculateStats();
        this.isLoading = false;
      },
      error: (err) => {
        console.error('❌ Error loading devices:', err);
        this.errorMessage = 'Erreur lors du chargement des appareils';
        this.isLoading = false;
      }
    });

    // Charger les notifications
    this.notificationService.getNotifications().pipe(takeUntil(this.destroy$)).subscribe({
      next: (notifications) => {
        this.notifications = notifications;
      },
      error: (err) => {
        console.error('Error loading notifications:', err);
      }
    });

    // Charger le compteur non lu
    this.notificationService.getUnreadCount().pipe(takeUntil(this.destroy$)).subscribe({
      next: (count) => {
        this.unreadCount = count;
      },
      error: (err) => {
        console.error('Error loading unread count:', err);
      }
    });
  }

  calculateStats(): void {
    const totalDevices = this.devices.length;
    const onlineDevices = this.devices.filter(d => d.online === true).length;
    const offlineDevices = totalDevices - onlineDevices;
    const lowBatteryDevices = this.devices.filter(d => d.batteryLevel <= 25).length;
    const onlinePercentage = totalDevices > 0 ? Math.round((onlineDevices / totalDevices) * 100) : 0;

    this.stats = {
      totalDevices,
      onlineDevices,
      offlineDevices,
      lowBatteryDevices,
      onlinePercentage
    };
    
    console.log('📊 Stats:', this.stats);
  }

  get criticalDevices(): Device[] {
    return this.devices.filter(d => !d.online || d.batteryLevel <= 25).slice(0, 3);
  }

  get recentNotifications(): Notification[] {
    return this.notifications.slice(0, 5);
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onNotificationTap(): void {
    this.ngZone.run(() => {
      this.routerExtensions.navigate(['/notifications']);
    });
  }

  onDeviceTap(deviceId: string): void {
    if (deviceId) {
      this.ngZone.run(() => {
        this.routerExtensions.navigate(['/devices', deviceId]);
      });
    }
  }

  onSeeAllDevices(): void {
    this.ngZone.run(() => {
      this.routerExtensions.navigate(['/devices']);
    });
  }

  onRefresh(): void {
    this.isLoading = true;
    this.errorMessage = '';
    this.deviceService.refreshDevices();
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

  getProgressWidth(percentage: number): string {
    return `${percentage}%`;
  }
}