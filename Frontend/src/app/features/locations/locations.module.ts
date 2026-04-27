import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { NgxPaginationModule } from 'ngx-pagination';

import { SharedModule } from '@app/shared/shared.module';
import { LocationsRoutingModule } from './locations-routing.module';
import { LocationListComponent } from './pages/location-list/location-list.component';
import { LocationMapComponent } from './pages/location-map/location-map.component';
import { LocationDetailComponent } from './pages/location-detail/location-detail.component';
import { LocationTrackComponent } from './pages/location-track/location-track.component';
import { LocationFiltersComponent } from './components/location-filters/location-filters.component';
import { LocationTimelineComponent } from './components/location-timeline/location-timeline.component';

@NgModule({
  declarations: [
    LocationListComponent,
    LocationMapComponent,
    LocationDetailComponent,
    LocationTrackComponent,
    LocationFiltersComponent,
    LocationTimelineComponent
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule,
    LeafletModule,
    NgxPaginationModule,
    SharedModule,
    LocationsRoutingModule
  ]
})
export class LocationsModule { }