import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'batteryColor'
})
export class BatteryColorPipe implements PipeTransform {
  transform(level: number): string {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }
}