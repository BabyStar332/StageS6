import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { SharedModule } from '@app/shared/shared.module';
import { DevicesRoutingModule } from './devices-routing.module';

// Pages
import { DeviceListComponent } from './pages/device-list/device-list.component';
import { DeviceDetailComponent } from './pages/device-detail/device-detail.component';
import { DeviceFormComponent } from './pages/device-form/device-form.component';

// Components
import { DeviceCardComponent } from './components/device-card/device-card.component';
import { DeviceFiltersComponent } from './components/device-filters/device-filters.component';

@NgModule({
  declarations: [
    DeviceListComponent,
    DeviceDetailComponent,
    DeviceFormComponent,
    DeviceCardComponent,
    DeviceFiltersComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NgxPaginationModule,
    SharedModule,
    DevicesRoutingModule
  ]
})
export class DevicesModule { }