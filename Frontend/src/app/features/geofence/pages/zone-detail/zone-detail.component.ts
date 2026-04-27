import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import * as L from 'leaflet';
import { GeofenceZoneService } from '@app/core/services/geofence-zone.service';
import { LoadingService } from '@app/core/services/loading.service';
import { GeofenceZone } from '@app/core/models/geofence-zone.model';

@Component({
  selector: 'app-zone-detail',
  templateUrl: './zone-detail.component.html',
  styleUrls: ['./zone-detail.component.scss']
})
export class ZoneDetailComponent implements OnInit, OnDestroy {
  zone: GeofenceZone | null = null;
  isLoading = true;
  private subscriptions: Subscription[] = [];
  private map: L.Map | null = null;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private geofenceZoneService: GeofenceZoneService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadZone(id);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.map) {
      this.map.remove();
    }
  }

  loadZone(id: string): void {
    this.subscriptions.push(
      this.geofenceZoneService.getZoneById(id).subscribe({
        next: (zone) => {
          this.zone = zone;
          this.isLoading = false;
          this.initMap();
        },
        error: (error) => {
          console.error('Error loading zone:', error);
          this.loadingService.error('Zone non trouvée');
          this.router.navigate(['/geofence']);
        }
      })
    );
  }

  initMap(): void {
    if (!this.zone) return;
    
    this.map = L.map('zone-map').setView([this.zone.latitude, this.zone.longitude], 13);
    
    L.tileLayer('https://{s}.basemaps.cartocdn.com/light_all/{z}/{x}/{y}{r}.png', {
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    }).addTo(this.map);
    
    // Ajouter un cercle pour la zone
    L.circle([this.zone.latitude, this.zone.longitude], {
      color: '#667eea',
      fillColor: '#667eea',
      fillOpacity: 0.2,
      radius: this.zone.radiusMeters
    }).addTo(this.map).bindPopup(`
      <b>${this.zone.name}</b><br>
      Rayon: ${this.zone.radiusMeters}m
    `).openPopup();
    
    // Ajouter un marqueur au centre
    L.marker([this.zone.latitude, this.zone.longitude]).addTo(this.map)
      .bindPopup(`<b>${this.zone.name}</b><br>Centre de la zone`);
  }

  goBack(): void {
    this.router.navigate(['/geofence']);
  }

  edit(): void {
    if (this.zone) {
      this.router.navigate(['/geofence/edit', this.zone.id]);
    }
  }

  deleteZone(): void {
    if (this.zone && confirm('Êtes-vous sûr de vouloir supprimer cette zone ?')) {
      this.subscriptions.push(
        this.geofenceZoneService.deleteZone(this.zone!.id).subscribe({
          next: () => {
            this.loadingService.success('Zone supprimée avec succès');
            this.router.navigate(['/geofence']);
          },
          error: (error) => {
            console.error('Error deleting zone:', error);
            this.loadingService.error('Erreur lors de la suppression');
          }
        })
      );
    }
  }

  formatRadius(radius: number): string {
    if (radius >= 1000) {
      return `${(radius / 1000).toFixed(1)} km`;
    }
    return `${radius} m`;
  }
}