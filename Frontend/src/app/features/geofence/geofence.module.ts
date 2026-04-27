import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { LeafletModule } from '@asymmetrik/ngx-leaflet';
import { NgxPaginationModule } from 'ngx-pagination';

import { SharedModule } from '@app/shared/shared.module';
import { GeofenceRoutingModule } from './geofence-routing.module';

// Pages
import { ZoneListComponent } from './pages/zone-list/zone-list.component';
import { ZoneDetailComponent } from './pages/zone-detail/zone-detail.component';
import { ZoneFormComponent } from './pages/zone-form/zone-form.component';
import { ZoneMapComponent } from './pages/zone-map/zone-map.component';

// Components
import { ZoneCardComponent } from './components/zone-card/zone-card.component';

@NgModule({
  declarations: [
    ZoneListComponent,
    ZoneDetailComponent,
    ZoneFormComponent,
    ZoneMapComponent,
    ZoneCardComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    LeafletModule,
    NgxPaginationModule,
    SharedModule,
    GeofenceRoutingModule
  ]
})
export class GeofenceModule { }