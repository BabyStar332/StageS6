import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-stats-card',
  templateUrl: './stats-card.component.html',
  styleUrls: ['./stats-card.component.scss']
})
export class StatsCardComponent {
  @Input() title = '';
  @Input() value: string | number = '';
  @Input() subValue = '';
  @Input() icon = '';
  @Input() color: 'blue' | 'green' | 'purple' | 'red' | 'orange' = 'blue';
  @Input() trend?: number;
  @Input() trendLabel = '';
}