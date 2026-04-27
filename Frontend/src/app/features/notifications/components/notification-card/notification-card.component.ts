import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Notification, NotificationType } from '@app/core/models/notification.model';

@Component({
  selector: 'app-notification-card',
  templateUrl: './notification-card.component.html',
  styleUrls: ['./notification-card.component.scss']
})
export class NotificationCardComponent {
  @Input() notification!: Notification;
  @Input() deviceNames: string = '';
  @Input() typeIcon: string = '';
  @Input() typeClass: string = '';
  @Output() view = new EventEmitter<string>();

  onView(): void {
    this.view.emit(this.notification.id);
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMs / 3600000);
    const diffDays = Math.floor(diffMs / 86400000);
    
    if (diffMins < 1) return 'À l\'instant';
    if (diffMins < 60) return `Il y a ${diffMins} min`;
    if (diffHours < 24) return `Il y a ${diffHours} h`;
    return `Il y a ${diffDays} j`;
  }
}