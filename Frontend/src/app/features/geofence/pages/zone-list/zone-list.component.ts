import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { GeofenceZoneService } from '@app/core/services/geofence-zone.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';
import { GeofenceZone } from '@app/core/models/geofence-zone.model';

@Component({
  selector: 'app-zone-list',
  templateUrl: './zone-list.component.html',
  styleUrls: ['./zone-list.component.scss']
})
export class ZoneListComponent implements OnInit, OnDestroy {
  zones: GeofenceZone[] = [];
  filteredZones: GeofenceZone[] = [];
  isLoading = true;
  currentPage = 1;
  pageSize = 9;
  totalItems = 0;
  searchTerm = '';
  sortBy: 'name' | 'radius' | 'createdAt' = 'name';
  sortOrder: 'asc' | 'desc' = 'asc';

  private subscriptions: Subscription[] = [];

  constructor(
    private geofenceZoneService: GeofenceZoneService,
    private authService: KeycloakAuthService,
    private loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadZones();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadZones(): void {
    this.isLoading = true;
    const userId = this.authService.getCurrentUser()?.id || '';
    
    this.subscriptions.push(
      this.geofenceZoneService.getZonesByUserId(userId).subscribe({
        next: (zones) => {
          this.zones = zones;
          this.applyFilters();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading zones:', error);
          this.loadingService.error('Erreur lors du chargement des zones');
          this.isLoading = false;
        }
      })
    );
  }

  applyFilters(): void {
    let filtered = [...this.zones];
    
    if (this.searchTerm) {
      filtered = filtered.filter(zone => 
        zone.name.toLowerCase().includes(this.searchTerm.toLowerCase())
      );
    }
    
    // CORRECTION: Utiliser des conditions explicites au lieu d'indexation dynamique
    filtered.sort((a, b) => {
      let comparison = 0;
      
      switch (this.sortBy) {
        case 'name':
          comparison = a.name.localeCompare(b.name);
          break;
        case 'radius':
          comparison = a.radiusMeters - b.radiusMeters;
          break;
        case 'createdAt':
          comparison = new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime();
          break;
        default:
          comparison = 0;
      }
      
      return this.sortOrder === 'asc' ? comparison : -comparison;
    });
    
    this.filteredZones = filtered;
    this.totalItems = this.filteredZones.length;
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onSort(field: 'name' | 'radius' | 'createdAt'): void {
    if (this.sortBy === field) {
      this.sortOrder = this.sortOrder === 'asc' ? 'desc' : 'asc';
    } else {
      this.sortBy = field;
      this.sortOrder = 'asc';
    }
    this.applyFilters();
  }

  viewZone(id: string): void {
    this.router.navigate(['/geofence/detail', id]);
  }

  editZone(id: string): void {
    this.router.navigate(['/geofence/edit', id]);
  }

  deleteZone(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette zone ?')) {
      this.subscriptions.push(
        this.geofenceZoneService.deleteZone(id).subscribe({
          next: () => {
            this.loadingService.success('Zone supprimée avec succès');
            this.loadZones();
          },
          error: (error) => {
            console.error('Error deleting zone:', error);
            this.loadingService.error('Erreur lors de la suppression');
          }
        })
      );
    }
  }

  createZone(): void {
    this.router.navigate(['/geofence/create']);
  }

  viewMap(): void {
    this.router.navigate(['/geofence/map']);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  getSortIcon(field: string): string {
    if (this.sortBy !== field) return '↕️';
    return this.sortOrder === 'asc' ? '↑' : '↓';
  }
}