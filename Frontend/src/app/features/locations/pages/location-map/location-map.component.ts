import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { Router, ActivatedRoute } from '@angular/router';
import { Subscription } from 'rxjs';
import * as L from 'leaflet';
import { LocationService } from '@app/core/services/location.service';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Location } from '@app/core/models/location.model';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-location-map',
  templateUrl: './location-map.component.html',
  styleUrls: ['./location-map.component.scss']
})
export class LocationMapComponent implements OnInit, AfterViewInit, OnDestroy {
  locations: Location[] = [];
  devices: Map<string, Device> = new Map();
  isLoading = true;
  private map: L.Map | null = null;
  private markers: L.Marker[] = [];
  private polyline: L.Polyline | null = null;
  private subscriptions: Subscription[] = [];
  
  center: [number, number] = [33.5731, -7.5898];
  zoom = 6;
  showTrajectory = false;
  selectedDeviceId: string | null = null;

  constructor(
    private locationService: LocationService,
    private deviceService: DeviceService,
    private authService: KeycloakAuthService,
    private loadingService: LoadingService,
    private router: Router,
    private route: ActivatedRoute
  ) {}

  ngOnInit(): void {
    this.selectedDeviceId = this.route.snapshot.queryParamMap.get('deviceId');
    this.loadDevices();
    this.loadLocations();
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
  }

  initMap(): void {
    this.map = L.map('locations-map').setView(this.center, this.zoom);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }

  loadDevices(): void {
    const userId = this.authService.getCurrentUser()?.id || '';
    this.subscriptions.push(
      this.deviceService.getDevicesByUserId(userId).subscribe({
        next: (devices) => {
          devices.forEach(device => {
            this.devices.set(device.id, device);
          });
        },
        error: (error) => {
          console.error('Error loading devices:', error);
        }
      })
    );
  }

  loadLocations(): void {
    this.isLoading = true;
    
    let request;
    if (this.selectedDeviceId) {
      request = this.locationService.getLocationsByDeviceId(this.selectedDeviceId);
    } else {
      request = this.locationService.getRecentLocations(10080);
    }
    
    this.subscriptions.push(
      request.subscribe({
        next: (locations) => {
          this.locations = locations;
          this.isLoading = false;
          this.updateMap();
        },
        error: (error) => {
          console.error('Error loading locations:', error);
          this.loadingService.error('Erreur lors du chargement des localisations');
          this.isLoading = false;
        }
      })
    );
  }

  updateMap(): void {
    if (!this.map) return;
    
    this.markers.forEach(marker => marker.remove());
    this.markers = [];
    
    if (this.polyline) {
      this.polyline.remove();
      this.polyline = null;
    }
    
    if (this.locations.length === 0) return;
    
    // CORRECTION: Créer un tableau de points pour les bounds
    const latLngs: L.LatLngExpression[] = [];
    const points: L.LatLngExpression[] = [];
    
    this.locations.forEach(location => {
      const point = L.latLng(location.latitude, location.longitude);
      latLngs.push(point);
      points.push(point);
      
      const device = this.devices.get(location.deviceId);
      const popupContent = `
        <div class="map-popup">
          <strong>${device?.name || 'Appareil'}</strong><br>
          📍 ${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}<br>
          🕐 ${new Date(location.timestamp).toLocaleString()}
        </div>
      `;
      
      const marker = L.marker(point).bindPopup(popupContent);
      marker.addTo(this.map!);
      this.markers.push(marker);
    });
    
    if (this.showTrajectory && points.length > 1) {
      this.polyline = L.polyline(points, {
        color: '#667eea',
        weight: 3,
        opacity: 0.7
      }).addTo(this.map);
    }
    
    // CORRECTION: Passer les coordonnées à latLngBounds
    if (latLngs.length > 0) {
      const bounds = L.latLngBounds(latLngs);
      this.map.fitBounds(bounds.pad(0.1));
    }
  }

  // CORRECTION: Méthode avec typage correct
  onDeviceChange(value: string): void {
    this.selectedDeviceId = value === 'null' ? null : value;
    this.loadLocations();
  }

  toggleTrajectory(): void {
    this.showTrajectory = !this.showTrajectory;
    this.updateMap();
  }

  refreshMap(): void {
    this.loadLocations();
  }

  goBack(): void {
    this.router.navigate(['/locations']);
  }

  getDevicesList(): Array<{id: string, name: string}> {
    return Array.from(this.devices.entries()).map(([id, device]) => ({
      id, name: device.name
    }));
  }
}