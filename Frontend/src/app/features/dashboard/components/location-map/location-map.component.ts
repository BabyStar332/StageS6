import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import * as L from 'leaflet';
import { LocationService } from '@app/core/services/location.service';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { Location } from '@app/core/models/location.model';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-location-map',
  templateUrl: './location-map.component.html',
  styleUrls: ['./location-map.component.scss']
})
export class LocationMapComponent implements OnInit, AfterViewInit, OnDestroy {
  private map: L.Map | null = null;
  private markers: L.Marker[] = [];
  private devices: Device[] = [];
  private locations: Location[] = [];
  isLoading = true;
  center = [33.5731, -7.5898]; // Casablanca
  zoom = 12;

  constructor(
    private locationService: LocationService,
    private deviceService: DeviceService,
    private authService: KeycloakAuthService
  ) {}

  ngOnInit(): void {
    this.loadData();
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  ngOnDestroy(): void {
    if (this.map) {
      this.map.remove();
    }
  }

  initMap(): void {
    this.map = L.map('location-map').setView(this.center as L.LatLngExpression, this.zoom);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>',
      subdomains: 'abcd',
      maxZoom: 19
    }).addTo(this.map);
  }

  loadData(): void {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.deviceService.getDevicesByUserId(userId).subscribe({
      next: (devices) => {
        this.devices = devices;
        this.loadLatestLocations();
      },
      error: () => {
        this.isLoading = false;
      }
    });
  }

  loadLatestLocations(): void {
    const promises = this.devices.map(device =>
      this.locationService.getLastLocation(device.id).toPromise()
    );
    
    Promise.all(promises).then(locations => {
      this.locations = locations.filter(l => l !== null) as Location[];
      this.updateMarkers();
      this.isLoading = false;
    }).catch(() => {
      this.isLoading = false;
    });
  }

  updateMarkers(): void {
    if (!this.map) return;
    
    // Supprimer les anciens marqueurs
    this.markers.forEach(marker => marker.remove());
    this.markers = [];
    
    // Ajouter les nouveaux marqueurs
    this.locations.forEach(location => {
      const device = this.devices.find(d => d.id === location.deviceId);
      const popupContent = `
        <div class="map-popup">
          <strong>${device?.name || 'Appareil inconnu'}</strong><br>
          📍 ${location.latitude.toFixed(4)}, ${location.longitude.toFixed(4)}<br>
          🔋 ${device?.batteryLevel || 0}%<br>
          📡 ${this.getGpsSignalIcon(device?.gpsSignal || 'NONE')}<br>
          🕐 ${new Date(location.timestamp).toLocaleString()}
        </div>
      `;
      
      const marker = L.marker([location.latitude, location.longitude] as L.LatLngExpression)
        .bindPopup(popupContent)
        .addTo(this.map!);
      
      this.markers.push(marker);
    });
    
    // Ajuster la vue pour voir tous les marqueurs
    if (this.markers.length > 0 && this.map) {
      const group = L.featureGroup(this.markers);
      this.map.fitBounds(group.getBounds().pad(0.1));
    }
  }

  private getGpsSignalIcon(signal: string): string {
    switch (signal) {
      case 'STRONG': return '🟢 Fort';
      case 'GOOD': return '🟡 Bon';
      case 'WEAK': return '🟠 Faible';
      default: return '🔴 Aucun';
    }
  }

  refreshMap(): void {
    this.isLoading = true;
    this.loadLatestLocations();
  }
}