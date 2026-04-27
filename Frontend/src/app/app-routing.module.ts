import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';
import { AuthCallbackComponent } from './features/auth/auth-callback/auth-callback.component';

const routes: Routes = [
  { 
    path: 'auth/callback', 
    component: AuthCallbackComponent
  },
  { 
    path: 'dashboard', 
    loadChildren: () => import('./features/dashboard/dashboard.module').then(m => m.DashboardModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'devices', 
    loadChildren: () => import('./features/devices/devices.module').then(m => m.DevicesModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'geofence', 
    loadChildren: () => import('./features/geofence/geofence.module').then(m => m.GeofenceModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'locations', 
    loadChildren: () => import('./features/locations/locations.module').then(m => m.LocationsModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'notifications', 
    loadChildren: () => import('./features/notifications/notifications.module').then(m => m.NotificationsModule),
    canActivate: [AuthGuard]
  },
  { 
    path: 'users', 
    loadChildren: () => import('./features/users/users.module').then(m => m.UsersModule),
    canActivate: [AuthGuard, RoleGuard],
    data: { roles: ['ADMIN'] }
  },
  { path: '', redirectTo: '/dashboard', pathMatch: 'full' },
  { path: '**', redirectTo: '/dashboard' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule]
})
export class AppRoutingModule { }