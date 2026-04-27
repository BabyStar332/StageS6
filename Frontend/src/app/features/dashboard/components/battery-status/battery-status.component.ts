import { Component, OnInit } from '@angular/core';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-battery-status',
  templateUrl: './battery-status.component.html',
  styleUrls: ['./battery-status.component.scss']
})
export class BatteryStatusComponent implements OnInit {
  devices: Device[] = [];
  isLoading = true;
  averageBattery = 0;
  criticalCount = 0;
  lowCount = 0;
  goodCount = 0;

  constructor(
    private deviceService: DeviceService,
    private authService: KeycloakAuthService
  ) {}

  ngOnInit(): void {
    this.loadBatteryStatus();
  }

  loadBatteryStatus(): void {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: (devices) => {
        this.devices = devices;
        this.calculateStats();
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  calculateStats(): void {
    if (this.devices.length === 0) return;
    
    const total = this.devices.reduce((sum, d) => sum + d.batteryLevel, 0);
    this.averageBattery = total / this.devices.length;
    this.criticalCount = this.devices.filter(d => d.batteryLevel < 15).length;
    this.lowCount = this.devices.filter(d => d.batteryLevel >= 15 && d.batteryLevel < 50).length;
    this.goodCount = this.devices.filter(d => d.batteryLevel >= 50).length;
  }

  getBatteryClass(level: number): string {
    if (level < 15) return 'critical';
    if (level < 50) return 'low';
    return 'good';
  }
}