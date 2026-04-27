import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { NotificationListComponent } from './pages/notification-list/notification-list.component';
import { NotificationDetailComponent } from './pages/notification-detail/notification-detail.component';
import { AuthGuard } from '@app/core/guards/auth.guard';

const routes: Routes = [
  { path: '', component: NotificationListComponent, canActivate: [AuthGuard] },
  { path: 'detail/:id', component: NotificationDetailComponent, canActivate: [AuthGuard] }
];

@NgModule({
  imports: [RouterModule.forChild(routes)],
  exports: [RouterModule]
})
export class NotificationsRoutingModule { }