import { Component, Input, Output, EventEmitter } from '@angular/core';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-device-card',
  templateUrl: './device-card.component.html',
  styleUrls: ['./device-card.component.scss']
})
export class DeviceCardComponent {
  @Input() device!: Device;
  @Output() view = new EventEmitter<string>();
  @Output() edit = new EventEmitter<string>();
  @Output() delete = new EventEmitter<string>();

  onView(): void {
    this.view.emit(this.device.id);
  }

  onEdit(event: Event): void {
    event.stopPropagation();
    this.edit.emit(this.device.id);
  }

  onDelete(event: Event): void {
    event.stopPropagation();
    this.delete.emit(this.device.id);
  }

  getBatteryColor(level: number): string {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }

  getBatteryIcon(level: number): string {
    if (level >= 90) return '🔋';
    if (level >= 50) return '🔋';
    if (level >= 20) return '🪫';
    return '⚠️';
  }

  getStatusIcon(online: boolean): string {
    return online ? '🟢' : '🔴';
  }

  getStatusText(online: boolean): string {
    return online ? 'En ligne' : 'Hors ligne';
  }

  getGpsSignalIcon(signal: string): string {
    const icons: Record<string, string> = {
      'STRONG': '🟢',
      'GOOD': '🟡',
      'WEAK': '🟠',
      'NONE': '🔴'
    };
    return icons[signal] || '⚪';
  }
}