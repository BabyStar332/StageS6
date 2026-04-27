import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';

// Components
import { HeaderComponent } from './components/header/header.component';
import { FooterComponent } from './components/footer/footer.component';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { LoadingComponent } from './components/loading/loading.component';
import { ForbiddenComponent } from './components/forbidden/forbidden.component';
import { UnauthorizedComponent } from './components/unauthorized/unauthorized.component';
import { ConfirmationDialogComponent } from './components/confirmation-dialog/confirmation-dialog.component';
import { ToastComponent } from './components/toast/toast.component';
import { SearchBarComponent } from './components/search-bar/search-bar.component';

// Directives
import { ClickOutsideDirective } from './directives/click-outside.directive';
import { DebounceClickDirective } from './directives/debounce-click.directive';
import { TooltipDirective } from './directives/tooltip.directive';

// Pipes
import { SafeHtmlPipe } from './pipes/safe-html.pipe';
import { TruncatePipe } from './pipes/truncate.pipe';
import { DateFormatPipe } from './pipes/date-format.pipe';
import { DistanceFormatPipe } from './pipes/distance-format.pipe';
import { BatteryColorPipe } from './pipes/battery-color.pipe';
import { GpsSignalIconPipe } from './pipes/gps-signal-icon.pipe';

@NgModule({
  declarations: [
    // Components
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    LoadingComponent,
    ForbiddenComponent,
    UnauthorizedComponent,
    ConfirmationDialogComponent,
    ToastComponent,
    SearchBarComponent,
    // Directives
    ClickOutsideDirective,
    DebounceClickDirective,
    TooltipDirective,
    // Pipes
    SafeHtmlPipe,
    TruncatePipe,
    DateFormatPipe,
    DistanceFormatPipe,
    BatteryColorPipe,
    GpsSignalIconPipe
  ],
  imports: [
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule
  ],
  exports: [
    // Components
    HeaderComponent,
    FooterComponent,
    SidebarComponent,
    LoadingComponent,
    ForbiddenComponent,
    UnauthorizedComponent,
    ConfirmationDialogComponent,
    ToastComponent,
    SearchBarComponent,
    // Directives
    ClickOutsideDirective,
    DebounceClickDirective,
    TooltipDirective,
    // Pipes
    SafeHtmlPipe,
    TruncatePipe,
    DateFormatPipe,
    DistanceFormatPipe,
    BatteryColorPipe,
    GpsSignalIconPipe,
    // Modules
    CommonModule,
    RouterModule,
    ReactiveFormsModule,
    FormsModule
  ]
})
export class SharedModule {}