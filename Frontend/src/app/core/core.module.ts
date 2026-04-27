import { NgModule, Optional, SkipSelf } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClientModule } from '@angular/common/http';

// Guards
import { AuthGuard, RoleGuard, NoAuthGuard } from './guards';

// Services
import {
  KeycloakAuthService,
  DeviceService,
  GeofenceZoneService,
  LocationService,
  NotificationService,
  UserService,
  DashboardService,
  CacheService,
  LoadingService,
  WebSocketService
} from './services';

// Interceptors
import { interceptors } from './interceptors';

@NgModule({
  imports: [
    CommonModule,
    HttpClientModule
  ],
  providers: [
    // Guards
    AuthGuard,
    RoleGuard,
    NoAuthGuard,
    // Services
    KeycloakAuthService,
    DeviceService,
    GeofenceZoneService,
    LocationService,
    NotificationService,
    UserService,
    DashboardService,
    CacheService,
    LoadingService,
    WebSocketService,
    // Interceptors
    ...interceptors
  ]
})
export class CoreModule {
  constructor(@Optional() @SkipSelf() parentModule: CoreModule) {
    if (parentModule) {
      throw new Error('CoreModule is already loaded. Import it in the AppModule only');
    }
  }
}