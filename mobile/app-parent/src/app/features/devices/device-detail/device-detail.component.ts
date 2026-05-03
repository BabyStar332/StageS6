import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { RouterExtensions } from '@nativescript/angular';
import { Observable } from 'rxjs';
import { DeviceService } from '../../../core/services/device.service';
import { Device } from '../../../core/models';

@Component({
  selector: 'app-device-detail',
  templateUrl: './device-detail.component.html',
  styleUrls: ['./device-detail.component.css']
})
export class DeviceDetailComponent implements OnInit {
  device$: Observable<Device | undefined>;
  deviceId: string;

  constructor(
    private route: ActivatedRoute,
    private deviceService: DeviceService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    this.deviceId = this.route.snapshot.params.id;
    this.device$ = this.deviceService.getDeviceById(this.deviceId);
  }

  onBack(): void {
    this.routerExtensions.back();
  }

  onToggleOnline(): void {
    this.deviceService.toggleOnline(this.deviceId);
  }

  onEdit(): void {
    // Navigate to edit page
  }

  onDelete(): void {
    // Confirm and delete
    this.deviceService.deleteDevice(this.deviceId);
    this.routerExtensions.back();
  }
}
