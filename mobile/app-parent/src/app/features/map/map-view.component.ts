import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Observable } from 'rxjs';
import { DeviceService } from '../../core/services/device.service';
import { Device } from '../../core/models';

@Component({
  selector: 'app-map-view',
  templateUrl: './map-view.component.html',
  styleUrls: ['./map-view.component.css']
})
export class MapViewComponent implements OnInit {
  devices$: Observable<Device[]>;

  constructor(
    private deviceService: DeviceService,
    private routerExtensions: RouterExtensions
  ) {
    this.devices$ = this.deviceService.getDevices();
  }

  ngOnInit(): void {}

  onBack(): void {
    this.routerExtensions.back();
  }
}
