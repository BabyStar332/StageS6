import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LocationListComponent } from './pages/location-list/location-list.component';
import { LocationMapComponent } from './pages/location-map/location-map.component';
import { LocationDetailComponent } from './pages/location-detail/location-detail.component';
import { LocationTrackComponent } from './pages/location-track/location-track.component';
import { AuthGuard } from '@app/core/guards/auth.guard';

const routes: Routes = [
  { path: '', component: LocationListComponent, canActivate: [AuthGuard] },
  { path: 'map', component: LocationMapComponent, canActivate: [AuthGuard] },
  { path: 'track/:deviceId', component: LocationTrackComponent, canActivate: [AuthGuard] },
  { path: 'detail/:id', component: LocationDetailComponent, canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class LocationsRoutingModule { }