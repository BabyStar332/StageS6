import { Component, Input, Output, EventEmitter } from '@angular/core';
import { NotificationType } from '@app/core/models/notification.model';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-notification-filters',
  templateUrl: './notification-filters.component.html',
  styleUrls: ['./notification-filters.component.scss']
})
export class NotificationFiltersComponent {
  @Input() searchTerm = '';
  @Input() selectedType: NotificationType | null = null;
  @Input() selectedReadStatus: 'all' | 'read' | 'unread' = 'all';
  @Input() notificationTypes: { value: NotificationType; label: string; icon: string }[] = [];
  @Input() devices: Map<string, Device> = new Map();
  
  @Output() searchChange = new EventEmitter<string>();
  @Output() typeChange = new EventEmitter<NotificationType | null>();
  @Output() readStatusChange = new EventEmitter<'all' | 'read' | 'unread'>();
  @Output() reset = new EventEmitter<void>();

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }

  onTypeChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.typeChange.emit(value === '' ? null : value as NotificationType);
  }

  onReadStatusChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value as 'all' | 'read' | 'unread';
    this.readStatusChange.emit(value);
  }

  onReset(): void {
    this.reset.emit();
  }
}