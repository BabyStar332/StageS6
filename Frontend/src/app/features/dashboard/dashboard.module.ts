import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule } from '@angular/forms';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';

import { SharedModule } from '@app/shared/shared.module';
import { DashboardComponent } from './dashboard.component';
import { StatsCardComponent } from './components/stats-card/stats-card.component';
import { RecentDevicesComponent } from './components/recent-devices/recent-devices.component';
import { RecentLocationsComponent } from './components/recent-locations/recent-locations.component';
import { NotificationsPanelComponent } from './components/notifications-panel/notifications-panel.component';
import { BatteryStatusComponent } from './components/battery-status/battery-status.component';
import { LocationMapComponent } from './components/location-map/location-map.component';

@NgModule({
  declarations: [
    DashboardComponent,
    StatsCardComponent,
    RecentDevicesComponent,
    RecentLocationsComponent,
    NotificationsPanelComponent,
    BatteryStatusComponent,
    LocationMapComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LeafletModule,
    SharedModule,
    RouterModule.forChild([
      { 
        path: '', 
        component: DashboardComponent 
      }
    ])
  ],
  exports: [
    DashboardComponent,
    RouterModule
  ]
})
export class DashboardModule { }