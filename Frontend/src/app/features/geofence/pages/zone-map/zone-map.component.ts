import { Component, OnInit, AfterViewInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import * as L from 'leaflet';
import { GeofenceZoneService } from '@app/core/services/geofence-zone.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';
import { GeofenceZone } from '@app/core/models/geofence-zone.model';

@Component({
  selector: 'app-zone-map',
  templateUrl: './zone-map.component.html',
  styleUrls: ['./zone-map.component.scss']
})
export class ZoneMapComponent implements OnInit, AfterViewInit, OnDestroy {
  zones: GeofenceZone[] = [];
  isLoading = true;
  private map: L.Map | null = null;
  private circles: L.Circle[] = [];
  private markers: L.Marker[] = [];
  private subscriptions: Subscription[] = [];
  center: [number, number] = [33.5731, -7.5898]; // Casablanca
  zoom = 6;

  constructor(
    private geofenceZoneService: GeofenceZoneService,
    private authService: KeycloakAuthService,
    private loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadZones();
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
    this.map = L.map('zones-map').setView(this.center, this.zoom);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }

  loadZones(): void {
    const userId = this.authService.getCurrentUser()?.id || '';
    
    this.subscriptions.push(
      this.geofenceZoneService.getZonesByUserId(userId).subscribe({
        next: (zones) => {
          this.zones = zones;
          this.isLoading = false;
          this.updateMap();
        },
        error: (error) => {
          console.error('Error loading zones:', error);
          this.loadingService.error('Erreur lors du chargement des zones');
          this.isLoading = false;
        }
      })
    );
  }

  updateMap(): void {
    if (!this.map) return;
    
    this.circles.forEach(circle => circle.remove());
    this.markers.forEach(marker => marker.remove());
    this.circles = [];
    this.markers = [];
    
    // CORRECTION: Créer un tableau de points pour les bounds
    const latLngs: L.LatLngExpression[] = [];
    
    this.zones.forEach(zone => {
      const center = L.latLng(zone.latitude, zone.longitude);
      latLngs.push(center);
      
      const circle = L.circle(center, {
        color: '#667eea',
        fillColor: '#667eea',
        fillOpacity: 0.2,
        radius: zone.radiusMeters
      }).addTo(this.map!);
      
      circle.bindPopup(`
        <b>${zone.name}</b><br>
        📍 ${zone.latitude}, ${zone.longitude}<br>
        📏 Rayon: ${zone.radiusMeters}m<br>
        <button onclick="window.location.href='/geofence/detail/${zone.id}'">Voir détails</button>
      `);
      
      this.circles.push(circle);
      
      const marker = L.marker(center).addTo(this.map!);
      marker.bindPopup(`<b>${zone.name}</b><br>Centre de la zone`);
      this.markers.push(marker);
    });
    
    // CORRECTION: Passer les coordonnées à latLngBounds
    if (latLngs.length > 0) {
      const bounds = L.latLngBounds(latLngs);
      this.map.fitBounds(bounds.pad(0.1));
    } else {
      this.map.setView(this.center, this.zoom);
    }
  }

  refreshMap(): void {
    this.loadZones();
  }

  goBack(): void {
    this.router.navigate(['/geofence']);
  }
}