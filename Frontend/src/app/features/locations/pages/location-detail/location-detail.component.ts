import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import * as L from 'leaflet';
import { LocationService } from '@app/core/services/location.service';
import { DeviceService } from '@app/core/services/device.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Location } from '@app/core/models/location.model';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-location-detail',
  templateUrl: './location-detail.component.html',
  styleUrls: ['./location-detail.component.scss']
})
export class LocationDetailComponent implements OnInit, OnDestroy {
  location: Location | null = null;
  device: Device | null = null;
  isLoading = true;
  private subscriptions: Subscription[] = [];
  private map: L.Map | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private locationService: LocationService,
    private deviceService: DeviceService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadLocation(id);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
  }

  loadLocation(id: string): void {
    this.subscriptions.push(
      this.locationService.getLocationById(id).subscribe({
        next: (location) => {
          this.location = location;
          this.loadDevice(location.deviceId);
          this.isLoading = false;
          this.initMap();
        },
        error: (error) => {
          console.error('Error loading location:', error);
          this.loadingService.error('Localisation non trouvée');
          this.router.navigate(['/locations']);
        }
      })
    );
  }

  loadDevice(deviceId: string): void {
    this.subscriptions.push(
      this.deviceService.getDeviceById(deviceId).subscribe({
        next: (device) => {
          this.device = device;
        },
        error: (error) => {
          console.error('Error loading device:', error);
        }
      })
    );
  }

  initMap(): void {
    if (!this.location) return;
    
    this.map = L.map('location-detail-map').setView([this.location.latitude, this.location.longitude], 15);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
    
    const popupContent = `
      <b>${this.device?.name || 'Appareil'}</b><br>
      📍 ${this.location.latitude}, ${this.location.longitude}<br>
      🕐 ${new Date(this.location.timestamp).toLocaleString()}
    `;
    
    L.marker([this.location.latitude, this.location.longitude])
      .bindPopup(popupContent)
      .addTo(this.map)
      .openPopup();
  }

  goBack(): void {
    this.router.navigate(['/locations']);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString();
  }
}