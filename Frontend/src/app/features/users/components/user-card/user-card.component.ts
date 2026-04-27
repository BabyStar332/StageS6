import { Component, Input, Output, EventEmitter } from '@angular/core';
import { User } from '@app/core/models/user.model';

@Component({
  selector: 'app-user-card',
  templateUrl: './user-card.component.html',
  styleUrls: ['./user-card.component.scss']
})
export class UserCardComponent {
  @Input() user!: User;
  @Input() initials = '';
  @Output() view = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  onView(): void {
    this.view.emit(this.user.id);
  }

  onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit(this.user.id);
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.user.id);
  }

  getRoleBadgeClass(role: string): string {
    const classes: Record<string, string> = {
      'ADMIN': 'admin',
      'PARENT': 'parent',
      'CHILD': 'child'
    };
    return classes[role] || 'default';
  }
}