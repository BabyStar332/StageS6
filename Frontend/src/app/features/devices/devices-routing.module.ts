import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { DeviceListComponent } from './pages/device-list/device-list.component';
import { DeviceDetailComponent } from './pages/device-detail/device-detail.component';
import { DeviceFormComponent } from './pages/device-form/device-form.component';
import { AuthGuard } from '@app/core/guards/auth.guard';
import { RoleGuard } from '@app/core/guards/role.guard';

const routes: Routes = [
  { path: '', component: DeviceListComponent, canActivate: [AuthGuard] },
  { path: 'detail/:id', component: DeviceDetailComponent, canActivate: [AuthGuard] },
  { path: 'create', component: DeviceFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN'] } },
  { path: 'edit/:id', component: DeviceFormComponent, canActivate: [AuthGuard, RoleGuard], data: { roles: ['ADMIN'] } }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class DevicesRoutingModule { }