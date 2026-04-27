import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { NotificationService } from '@app/core/services/notification.service';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Notification, NotificationType } from '@app/core/models/notification.model';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-notification-list',
  templateUrl: './notification-list.component.html',
  styleUrls: ['./notification-list.component.scss']
})
export class NotificationListComponent implements OnInit, OnDestroy {
  notifications: Notification[] = [];
  filteredNotifications: Notification[] = [];
  devices: Map<string, Device> = new Map();
  isLoading = true;
  currentPage = 1;
  pageSize = 10;
  totalItems = 0;
  
  // Filters
  searchTerm = '';
  selectedType: NotificationType | null = null;
  selectedReadStatus: 'all' | 'read' | 'unread' = 'all';
  startDate: string = '';
  endDate: string = '';
  selectedDeviceId: string | null = null;
  
  notificationTypes: { value: NotificationType; label: string; icon: string }[] = [
    { value: 'INFO', label: 'Information', icon: 'ℹ️' },
    { value: 'WARNING', label: 'Avertissement', icon: '⚠️' },
    { value: 'ALERT', label: 'Alerte', icon: '🚨' },
    { value: 'LOW_BATTERY', label: 'Batterie faible', icon: '🔋' },
    { value: 'PHONE_OFF', label: 'Téléphone éteint', icon: '📱' },
    { value: 'OUT_OF_CIRCLE', label: 'Hors zone', icon: '🌍' },
    { value: 'ENTER_ZONE', label: 'Entrée zone', icon: '📍' },
    { value: 'EXIT_ZONE', label: 'Sortie zone', icon: '🚪' },
    { value: 'SPEED_ALERT', label: 'Excès de vitesse', icon: '🏎️' }
  ];

  private subscriptions: Subscription[] = [];

  constructor(
    private notificationService: NotificationService,
    private deviceService: DeviceService,
    private authService: KeycloakAuthService,
    private loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDevices();
    this.loadNotifications();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadDevices(): void {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(
      this.deviceService.getDevicesByUserId(userId).subscribe({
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

  loadNotifications(): void {
    this.isLoading = true;
    
    let request;
    if (this.selectedReadStatus === 'unread') {
      request = this.notificationService.getUnreadNotifications();
    } else if (this.selectedReadStatus === 'read') {
      request = this.notificationService.getReadNotifications();
    } else {
      request = this.notificationService.getTop10RecentNotifications();
    }
    
    this.subscriptions.push(
      request.subscribe({
        next: (notifications) => {
          this.notifications = notifications;
          this.applyFilters();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading notifications:', error);
          this.loadingService.error('Erreur lors du chargement des notifications');
          this.isLoading = false;
        }
      })
    );
  }

  applyFilters(): void {
    let filtered = [...this.notifications];
    
    if (this.searchTerm) {
      filtered = filtered.filter(notif => 
        notif.message.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    if (this.selectedType) {
      filtered = filtered.filter(notif => notif.type === this.selectedType);
    }
    
    if (this.selectedDeviceId) {
      filtered = filtered.filter(notif => 
        notif.deviceIds?.includes(this.selectedDeviceId!)
      );
    }
    
    if (this.startDate) {
      const start = new Date(this.startDate);
      filtered = filtered.filter(notif => new Date(notif.createdAt) >= start);
    }
    
    if (this.endDate) {
      const end = new Date(this.endDate);
      end.setHours(23, 59, 59);
      filtered = filtered.filter(notif => new Date(notif.createdAt) <= end);
    }
    
    filtered.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    
    this.filteredNotifications = filtered;
    this.totalItems = this.filteredNotifications.length;
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onTypeChange(type: NotificationType | null): void {
    this.selectedType = type;
    this.applyFilters();
  }

  onReadStatusChange(status: 'all' | 'read' | 'unread'): void {
    this.selectedReadStatus = status;
    this.loadNotifications();
  }

  onDeviceChange(deviceId: string): void {
    this.selectedDeviceId = deviceId || null;
    this.applyFilters();
  }

  onDateChange(): void {
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedType = null;
    this.selectedReadStatus = 'all';
    this.startDate = '';
    this.endDate = '';
    this.selectedDeviceId = null;
    this.loadNotifications();
  }

  markAllAsRead(): void {
    this.subscriptions.push(
      this.notificationService.markAllAsRead().subscribe({
        next: () => {
          this.loadingService.success('Toutes les notifications ont été marquées comme lues');
          this.loadNotifications();
        },
        error: (error) => {
          console.error('Error marking all as read:', error);
          this.loadingService.error('Erreur lors du marquage');
        }
      })
    );
  }

  viewNotification(id: string): void {
    this.router.navigate(['/notifications/detail', id]);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  getDeviceNames(deviceIds?: string[]): string {
    if (!deviceIds || deviceIds.length === 0) return 'Tous';
    return deviceIds.map(id => this.devices.get(id)?.name || id.slice(0, 8)).join(', ');
  }

  getTypeIcon(type: NotificationType): string {
    const icons: Record<NotificationType, string> = {
      'INFO': 'ℹ️',
      'WARNING': '⚠️',
      'ALERT': '🚨',
      'LOW_BATTERY': '🔋',
      'PHONE_OFF': '📱',
      'OUT_OF_CIRCLE': '🌍',
      'ENTER_ZONE': '📍',
      'EXIT_ZONE': '🚪',
      'SPEED_ALERT': '🏎️'
    };
    return icons[type] || '📢';
  }

  getTypeClass(type: NotificationType): string {
    const classes: Record<NotificationType, string> = {
      'INFO': 'info',
      'WARNING': 'warning',
      'ALERT': 'alert',
      'LOW_BATTERY': 'low-battery',
      'PHONE_OFF': 'phone-off',
      'OUT_OF_CIRCLE': 'out-circle',
      'ENTER_ZONE': 'enter',
      'EXIT_ZONE': 'exit',
      'SPEED_ALERT': 'speed'
    };
    return classes[type] || 'info';
  }
}