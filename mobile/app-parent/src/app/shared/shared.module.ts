import { NgModule, NO_ERRORS_SCHEMA } from '@angular/core';
import { NativeScriptCommonModule, NativeScriptFormsModule } from '@nativescript/angular';
import { BatteryBarComponent } from './components/battery-bar/battery-bar.component';
import { GpsSignalIconComponent } from './components/gps-signal-icon/gps-signal-icon.component';
import { TimeAgoPipe } from './pipes/time-ago.pipe';

@NgModule({
  imports: [
    NativeScriptCommonModule,
    NativeScriptFormsModule
  ],
  declarations: [
    BatteryBarComponent,
    GpsSignalIconComponent,
    TimeAgoPipe
  ],
  exports: [
    BatteryBarComponent,
    GpsSignalIconComponent,
    TimeAgoPipe,
    NativeScriptCommonModule,
    NativeScriptFormsModule
  ],
  schemas: [NO_ERRORS_SCHEMA]
})
export class SharedModule { }
