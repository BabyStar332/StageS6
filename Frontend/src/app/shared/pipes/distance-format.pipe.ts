import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'distanceFormat'
})
export class DistanceFormatPipe implements PipeTransform {
  transform(value: number): string {
    if (value === null || value === undefined) return '';
    
    if (value < 1000) {
      return `${Math.round(value)} m`;
    } else {
      return `${(value / 1000).toFixed(1)} km`;
    }
  }
}