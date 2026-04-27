import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-recent-devices',
  templateUrl: './recent-devices.component.html',
  styleUrls: ['./recent-devices.component.scss']
})
export class RecentDevicesComponent implements OnInit {
  devices: Device[] = [];
  isLoading = true;

  constructor(
    private deviceService: DeviceService,
    private authService: KeycloakAuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRecentDevices();
  }

  loadRecentDevices(): void {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: (devices) => {
        this.devices = devices.slice(0, 5);
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  viewDevice(id: string): void {
    this.router.navigate(['/devices/detail', id]);
  }

  getStatusIcon(online: boolean): string {
    return online ? '🟢' : '🔴';
  }

  getBatteryColor(level: number): string {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }
}