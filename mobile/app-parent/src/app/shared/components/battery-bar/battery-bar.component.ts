import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-battery-bar',
  templateUrl: './battery-bar.component.html',
  styleUrls: ['./battery-bar.component.css']
})
export class BatteryBarComponent {
  @Input() level: number = 0;
  @Input() size: 'sm' | 'md' | 'lg' = 'md';

  get color(): string {
    if (this.level <= 15) return '#f87171';
    if (this.level <= 30) return '#fb923c';
    return '#4ade80';
  }

  get width(): string {
    return `${this.level}%`;
  }
}
