import { Component, Input, Output, EventEmitter } from '@angular/core';
import { GeofenceZone } from '@app/core/models/geofence-zone.model';

@Component({
  selector: 'app-zone-card',
  templateUrl: './zone-card.component.html',
  styleUrls: ['./zone-card.component.scss']
})
export class ZoneCardComponent {
  @Input() zone!: GeofenceZone;
  @Output() view = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  onView(): void {
    this.view.emit(this.zone.id);
  }

  onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit(this.zone.id);
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.zone.id);
  }

  formatRadius(radius: number): string {
    if (radius >= 1000) {
      return `${(radius / 1000).toFixed(1)} km`;
    }
    return `${radius} m`;
  }
}