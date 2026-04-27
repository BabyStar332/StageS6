import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-location-filters',
  templateUrl: './location-filters.component.html',
  styleUrls: ['./location-filters.component.scss']
})
export class LocationFiltersComponent {
  @Input() searchTerm = '';
  @Input() selectedDeviceId: string | null = null;
  @Input() startDate = '';
  @Input() endDate = '';
  @Input() devices: Array<{id: string, name: string}> = [];
  
  @Output() searchChange = new EventEmitter<string>();
  @Output() deviceChange = new EventEmitter<string>();
  @Output() startDateChange = new EventEmitter<string>();
  @Output() endDateChange = new EventEmitter<string>();
  @Output() reset = new EventEmitter<void>();

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }

  onDeviceChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.deviceChange.emit(value);
  }

  onStartDateChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.startDateChange.emit(value);
  }

  onEndDateChange(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.endDateChange.emit(value);
  }

  onReset(): void {
    this.reset.emit();
  }
}