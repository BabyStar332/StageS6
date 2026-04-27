import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormsModule } from '@angular/forms';
import { NgxPaginationModule } from 'ngx-pagination';

import { SharedModule } from '@app/shared/shared.module';
import { NotificationsRoutingModule } from './notifications-routing.module';

// Pages
import { NotificationListComponent } from './pages/notification-list/notification-list.component';
import { NotificationDetailComponent } from './pages/notification-detail/notification-detail.component';

// Components
import { NotificationCardComponent } from './components/notification-card/notification-card.component';
import { NotificationFiltersComponent } from './components/notification-filters/notification-filters.component';

@NgModule({
  declarations: [
    NotificationListComponent,
    NotificationDetailComponent,
    NotificationCardComponent,
    NotificationFiltersComponent
  ],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    FormsModule,
    NgxPaginationModule,
    SharedModule,
    NotificationsRoutingModule
  ]
})
export class NotificationsModule { }