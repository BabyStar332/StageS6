import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptModule, NativeScriptHttpClientModule } from '@nativescript/angular';
import { HTTP_INTERCEPTORS } from '@angular/common/http';
import { AuthInterceptor } from './core/interceptors/auth.interceptor';

import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { SharedModule } from './shared/shared.module';

// Features
import { DashboardComponent } from './features/dashboard/dashboard.component';
import { DevicesComponent } from './features/devices/devices.component';
import { DeviceDetailComponent } from './features/devices/device-detail/device-detail.component';
import { NotificationsComponent } from './features/notifications/notifications.component';
import { ProfileComponent } from './features/profile/profile.component';
import { MapViewComponent } from './features/map/map-view.component';
import { LoginComponent } from './features/auth/login/login.component';
import { RegisterComponent } from './features/auth/register/register.component';

@NgModule({
  bootstrap: [AppComponent],
  imports: [
    NativeScriptModule,
    NativeScriptHttpClientModule,
    AppRoutingModule,
    SharedModule
  ],
  declarations: [
    AppComponent,
    DashboardComponent,
    DevicesComponent,
    DeviceDetailComponent,
    NotificationsComponent,
    ProfileComponent,
    MapViewComponent,
    LoginComponent,
    RegisterComponent
  ],
  providers: [
    {
      provide: HTTP_INTERCEPTORS,
      useClass: AuthInterceptor,
      multi: true
    }
  ],
  schemas: [NO_ERRORS_SCHEMA],
})
export class AppModule {}
