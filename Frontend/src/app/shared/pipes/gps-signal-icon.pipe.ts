import { Pipe, PipeTransform } from '@angular/core';

@Pipe({
  name: 'gpsSignalIcon'
})
export class GpsSignalIconPipe implements PipeTransform {
  transform(signal: string): string {
    switch (signal) {
      case 'STRONG': return '🟢';
      case 'GOOD': return '🟡';
      case 'WEAK': return '🟠';
      default: return '🔴';
    }
  }
}