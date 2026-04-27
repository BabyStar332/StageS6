import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ZoneListComponent } from './pages/zone-list/zone-list.component';
import { ZoneDetailComponent } from './pages/zone-detail/zone-detail.component';
import { ZoneFormComponent } from './pages/zone-form/zone-form.component';
import { ZoneMapComponent } from './pages/zone-map/zone-map.component';
import { AuthGuard } from '@app/core/guards/auth.guard';
import { RoleGuard } from '@app/core/guards/role.guard';

const routes: Routes = [
  { path: '', component: ZoneListComponent, canActivate: [AuthGuard] },
  { path: 'map', component: ZoneMapComponent, canActivate: [AuthGuard] },
  { path: 'detail/:id', component: ZoneDetailComponent, canActivate: [AuthGuard] },
  { path: 'create', component: ZoneFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN'] } },
  { path: 'edit/:id', component: ZoneFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN'] } }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class GeofenceRoutingModule { }