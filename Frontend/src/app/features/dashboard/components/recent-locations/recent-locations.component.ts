import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { LocationService } from '@app/core/services/location.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { DeviceService } from '@app/core/services/device.service';
import { Location } from '@app/core/models/location.model';
import { Device } from '@app/core/models/device.model';

interface LocationWithDevice extends Location {
  deviceName?: string;
}

@Component({
  selector: 'app-recent-locations',
  templateUrl: './recent-locations.component.html',
  styleUrls: ['./recent-locations.component.scss']
})
export class RecentLocationsComponent implements OnInit {
  locations: LocationWithDevice[] = [];
  isLoading = true;
  private devices: Map<string, Device> = new Map();

  constructor(
    private locationService: LocationService,
    private deviceService: DeviceService,
    private authService: KeycloakAuthService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadRecentLocations();
  }

  loadRecentLocations(): void {
    this.locationService.getRecentLocations(60).subscribe({
      next: (locations) => {
        this.locations = locations.slice(0, 5);
        this.loadDevices();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadDevices(): void {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: (devices) => {
        devices.forEach(device => {
          this.devices.set(device.id, device);
        });
        this.locations.forEach(location => {
          location.deviceName = this.devices.get(location.deviceId)?.name || 'Inconnu';
        });
        this.isLoading = false;
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  viewLocation(id: string): void {
    this.router.navigate(['/locations/detail', id]);
  }

  formatDate(dateStr: string): string {
    const date = new Date(dateStr);
    return date.toLocaleString();
  }
}