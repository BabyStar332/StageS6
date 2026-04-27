import { Component, Input, Output, EventEmitter } from '@angular/core';

@Component({
  selector: 'app-user-filters',
  templateUrl: './user-filters.component.html',
  styleUrls: ['./user-filters.component.scss']
})
export class UserFiltersComponent {
  @Input() searchTerm = '';
  @Input() selectedRole: string | null = null;
  @Input() filterByNni: boolean | null = null;
  @Input() availableRoles: string[] = [];
  
  @Output() searchChange = new EventEmitter<string>();
  @Output() roleChange = new EventEmitter<string | null>();
  @Output() nniFilterChange = new EventEmitter<boolean | null>();
  @Output() reset = new EventEmitter<void>();

  onSearch(event: Event): void {
    const value = (event.target as HTMLInputElement).value;
    this.searchChange.emit(value);
  }

  onRoleChange(event: Event): void {
    const value = (event.target as HTMLSelectElement).value;
    this.roleChange.emit(value === '' ? null : value);
  }

  setNniFilter(value: boolean | null): void {
    this.filterByNni = value;
    this.nniFilterChange.emit(value);
  }

  onReset(): void {
    this.reset.emit();
  }
}