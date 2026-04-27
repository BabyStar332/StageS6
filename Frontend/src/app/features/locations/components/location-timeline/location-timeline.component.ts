import { Component, Input, OnInit } from '@angular/core';
import { Location } from '@app/core/models/location.model';

@Component({
  selector: 'app-location-timeline',
  templateUrl: './location-timeline.component.html',
  styleUrls: ['./location-timeline.component.scss']
})
export class LocationTimelineComponent implements OnInit {
  @Input() locations: Location[] = [];
  groupedLocations: Map<string, Location[]> = new Map();
  dateGroups: string[] = [];

  ngOnInit(): void {
    this.groupLocationsByDate();
  }

  groupLocationsByDate(): void {
    this.groupedLocations.clear();
    
    this.locations.forEach(location => {
      const date = new Date(location.timestamp).toLocaleDateString();
      if (!this.groupedLocations.has(date)) {
        this.groupedLocations.set(date, []);
      }
      this.groupedLocations.get(date)!.push(location);
    });
    
    this.dateGroups = Array.from(this.groupedLocations.keys()).sort((a, b) => 
      new Date(b).getTime() - new Date(a).getTime()
    );
  }

  formatTime(dateStr: string): string {
    return new Date(dateStr).toLocaleTimeString();
  }

  formatCoords(lat: number, lng: number): string {
    return `${lat.toFixed(4)}, ${lng.toFixed(4)}`;
  }
}