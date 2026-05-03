import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-gps-signal-icon',
  templateUrl: './gps-signal-icon.component.html',
  styleUrls: ['./gps-signal-icon.component.css']
})
export class GpsSignalIconComponent {
  @Input() signal: 'STRONG' | 'GOOD' | 'WEAK' | 'NONE' = 'NONE';
  @Input() size: number = 14;

  get barCount(): number {
    switch (this.signal) {
      case 'STRONG': return 4;
      case 'GOOD': return 3;
      case 'WEAK': return 1;
      case 'NONE': return 0;
      default: return 0;
    }
  }

  get color(): string {
    switch (this.signal) {
      case 'STRONG': return '#4ade80';
      case 'GOOD': return '#fbbf24';
      case 'WEAK': return '#f87171';
      default: return '#64748b';
    }
  }
}
