import { Component, EventEmitter, Output, Input } from '@angular/core';
import { FormControl } from '@angular/forms';
import { debounceTime, distinctUntilChanged, Subject } from 'rxjs';

@Component({
  selector: 'app-search-bar',
  templateUrl: './search-bar.component.html',
  styleUrls: ['./search-bar.component.scss']
})
export class SearchBarComponent {
  @Input() placeholder = 'Rechercher...';
  @Output() search = new EventEmitter<string>();
  
  searchControl = new FormControl('');
  private searchSubject = new Subject<string>();

  constructor() {
    this.searchSubject.pipe(
      debounceTime(300),
      distinctUntilChanged()
    ).subscribe(term => {
      this.search.emit(term);
    });
  }

  onSearch(): void {
    const value = this.searchControl.value || '';
    this.searchSubject.next(value);
  }

  clear(): void {
    this.searchControl.setValue('');
    this.searchSubject.next('');
  }
}