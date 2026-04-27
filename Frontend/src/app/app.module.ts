import { NgModule, APP_INITIALIZER } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';

import { LayoutsModule } from './layouts/layouts.module';

import { CoreModule } from './core/core.module';

import { SharedModule } from './shared/shared.module';

import { DashboardModule } from './features/dashboard/dashboard.module';
import { DevicesModule } from './features/devices/devices.module';
import { GeofenceModule } from './features/geofence/geofence.module';
import { LocationsModule } from './features/locations/locations.module';
import { NotificationsModule } from './features/notifications/notifications.module';
import { UsersModule } from './features/users/users.module';
import { AuthModule } from './features/auth/auth.module';

// Services
import { KeycloakAuthService } from './core/services/keycloak-auth.service';

export function initializeAuth(authService: KeycloakAuthService) {
  return (): void => {
    if (!authService.isAuthenticated()) {
      authService.redirectToLogin();
    }
  };
}

@NgModule({
  declarations: [
    AppComponent
  ],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    AppRoutingModule,
    LayoutsModule,
    CoreModule,
    SharedModule,
    DashboardModule,  
    DevicesModule,
    GeofenceModule,
    LocationsModule,
    NotificationsModule,
    UsersModule,
    AuthModule
  ],
  providers: [
    {
      provide: APP_INITIALIZER,
      useFactory: initializeAuth,
      deps: [KeycloakAuthService],
      multi: true
    }
  ],
  bootstrap: [AppComponent]
})
export class AppModule { }