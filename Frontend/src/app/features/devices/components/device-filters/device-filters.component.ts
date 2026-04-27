import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-device-filters',
  templateUrl: './device-filters.component.html',
  styleUrls: ['./device-filters.component.scss']
})
export class DeviceFiltersComponent {
  @Input() searchTerm = '';
  @Input() filterOnline: boolean | null = null;
  @Input() filterLowBattery: boolean | null = null;
  
  @Output() searchChange = new EventEmitter<string>();
  @Output() filterChange = new EventEmitter<void>();
  @Output() reset = new EventEmitter<void>();

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }

  onFilterChange(): void {
    this.filterChange.emit();
  }

  onReset(): void {
    this.reset.emit();
  }

  getOnlineStatusLabel(): string {
    if (this.filterOnline === true) return 'En ligne';
    if (this.filterOnline === false) return 'Hors ligne';
    return 'Tous';
  }

  getBatteryLabel(): string {
    if (this.filterLowBattery === true) return 'Batterie faible';
    if (this.filterLowBattery === false) return 'Batterie OK';
    return 'Tous';
  }

  setOnlineFilter(value: boolean | null): void {
    this.filterOnline = value;
    this.onFilterChange();
  }

  setBatteryFilter(value: boolean | null): void {
    this.filterLowBattery = value;
    this.onFilterChange();
  }
}