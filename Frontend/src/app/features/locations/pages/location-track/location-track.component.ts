import { Component, OnInit, OnDestroy, AfterViewInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import * as L from 'leaflet';
import { LocationService } from '@app/core/services/location.service';
import { DeviceService } from '@app/core/services/device.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Location } from '@app/core/models/location.model';
import { Device } from '@app/core/models/device.model';
import { Chart } from 'chart.js';

@Component({
  selector: 'app-location-track',
  templateUrl: './location-track.component.html',
  styleUrls: ['./location-track.component.scss']
})
export class LocationTrackComponent implements OnInit, AfterViewInit, OnDestroy {
  deviceId: string | null = null;
  device: Device | null = null;
  locations: Location[] = [];
  isLoading = true;
  totalDistance = 0;
  averageSpeed = 0;
  duration = 0;
  
  private subscriptions: Subscription[] = [];
  private map: L.Map | null = null;
  private polyline: L.Polyline | null = null;
  private speedChart: Chart | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private locationService: LocationService,
    private deviceService: DeviceService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    this.deviceId = this.route.snapshot.paramMap.get('deviceId');
    if (this.deviceId) {
      this.loadDevice();
      this.loadLocations();
    }
  }

  ngAfterViewInit(): void {
    this.initMap();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
    if (this.speedChart) {
      this.speedChart.destroy();
    }
  }

  loadDevice(): void {
    this.subscriptions.push(
      this.deviceService.getDeviceById(this.deviceId!).subscribe({
        next: (device) => {
          this.device = device;
        },
        error: (error) => {
          console.error('Error loading device:', error);
        }
      })
    );
  }

  loadLocations(): void {
    this.isLoading = true;
    this.subscriptions.push(
      this.locationService.getLocationsByDeviceId(this.deviceId!).subscribe({
        next: (locations) => {
          this.locations = locations.sort((a, b) => 
            new Date(a.timestamp).getTime() - new Date(b.timestamp).getTime()
          );
          this.calculateStats();
          this.isLoading = false;
          this.updateMap();
          this.initChart();
        },
        error: (error) => {
          console.error('Error loading locations:', error);
          this.loadingService.error('Erreur lors du chargement des localisations');
          this.isLoading = false;
        }
      })
    );
  }

  calculateStats(): void {
    if (this.locations.length < 2) return;
    
    let distance = 0;
    for (let i = 1; i < this.locations.length; i++) {
      distance += this.calculateDistance(
        this.locations[i-1].latitude,
        this.locations[i-1].longitude,
        this.locations[i].latitude,
        this.locations[i].longitude
      );
    }
    this.totalDistance = distance;
    
    const startTime = new Date(this.locations[0].timestamp);
    const endTime = new Date(this.locations[this.locations.length - 1].timestamp);
    this.duration = (endTime.getTime() - startTime.getTime()) / 1000;
    
    this.averageSpeed = this.duration > 0 ? (this.totalDistance / this.duration) * 3.6 : 0;
  }

  calculateDistance(lat1: number, lon1: number, lat2: number, lon2: number): number {
    const R = 6371000;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
              Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
              Math.sin(dLon/2) * Math.sin(dLon/2);
    const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
    return R * c;
  }

  initMap(): void {
    if (this.locations.length === 0) return;
    
    const center = { lat: this.locations[0].latitude, lng: this.locations[0].longitude };
    this.map = L.map('track-map').setView([center.lat, center.lng], 13);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
  }

  updateMap(): void {
    if (!this.map || this.locations.length === 0) return;
    
    if (this.polyline) {
      this.polyline.remove();
    }
    
    // CORRECTION: Créer un tableau de points pour les bounds
    const latLngs: L.LatLngExpression[] = [];
    const points: L.LatLngExpression[] = [];
    
    this.locations.forEach(location => {
      const point = L.latLng(location.latitude, location.longitude);
      latLngs.push(point);
      points.push(point);
      
      L.marker(point).bindPopup(`
        <b>${this.device?.name}</b><br>
        🕐 ${new Date(location.timestamp).toLocaleString()}
      `).addTo(this.map!);
    });
    
    this.polyline = L.polyline(points, {
      color: '#667eea',
      weight: 3,
      opacity: 0.7
    }).addTo(this.map);
    
    // CORRECTION: Passer les coordonnées à latLngBounds
    if (latLngs.length > 0) {
      const bounds = L.latLngBounds(latLngs);
      this.map.fitBounds(bounds.pad(0.1));
    }
  }

  initChart(): void {
    const ctx = document.getElementById('speedChart') as HTMLCanvasElement;
    if (!ctx) return;
    
    const speeds: number[] = [];
    const times: string[] = [];
    
    for (let i = 1; i < this.locations.length; i++) {
      const distance = this.calculateDistance(
        this.locations[i-1].latitude,
        this.locations[i-1].longitude,
        this.locations[i].latitude,
        this.locations[i].longitude
      );
      const timeDiff = (new Date(this.locations[i].timestamp).getTime() - 
                        new Date(this.locations[i-1].timestamp).getTime()) / 1000;
      const speed = timeDiff > 0 ? (distance / timeDiff) * 3.6 : 0;
      speeds.push(speed);
      times.push(new Date(this.locations[i].timestamp).toLocaleTimeString());
    }
    
    this.speedChart = new Chart(ctx, {
      type: 'line',
      data: {
        labels: times,
        datasets: [{
          label: 'Vitesse (km/h)',
          data: speeds,
          borderColor: '#667eea',
          backgroundColor: 'rgba(102, 126, 234, 0.1)',
          fill: true,
          tension: 0.4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { position: 'top' }
        }
      }
    });
  }

  formatDistance(meters: number): string {
    if (meters >= 1000) {
      return `${(meters / 1000).toFixed(2)} km`;
    }
    return `${Math.round(meters)} m`;
  }

  formatDuration(seconds: number): string {
    const hours = Math.floor(seconds / 3600);
    const minutes = Math.floor((seconds % 3600) / 60);
    const secs = Math.floor(seconds % 60);
    return `${hours}h ${minutes}m ${secs}s`;
  }

  goBack(): void {
    this.router.navigate(['/locations']);
  }
}