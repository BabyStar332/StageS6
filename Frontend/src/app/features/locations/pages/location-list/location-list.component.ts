import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { LocationService } from '@app/core/services/location.service';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Location } from '@app/core/models/location.model';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-location-list',
  templateUrl: './location-list.component.html',
  styleUrls: ['./location-list.component.scss']
})
export class LocationListComponent implements OnInit, OnDestroy {
  locations: Location[] = [];
  filteredLocations: Location[] = [];
  devices: Map<string, Device> = new Map();
  isLoading = true;
  currentPage = 1;
  pageSize = 15;
  totalItems = 0;
  
  // Filters
  searchTerm = '';
  selectedDeviceId: string | null = null;
  startDate: string = '';
  endDate: string = '';
  
  private subscriptions: Subscription[] = [];

  constructor(
    private locationService: LocationService,
    private deviceService: DeviceService,
    private authService: KeycloakAuthService,
    private loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDevices();
    this.loadLocations();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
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
      request = this.locationService.getRecentLocations(10080); // 7 jours
    }
    
    this.subscriptions.push(
      request.subscribe({
        next: (locations) => {
          this.locations = locations;
          this.applyFilters();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading locations:', error);
          this.loadingService.error('Erreur lors du chargement des localisations');
          this.isLoading = false;
        }
      })
    );
  }

  applyFilters(): void {
    let filtered = [...this.locations];
    
    if (this.searchTerm) {
      filtered = filtered.filter(location => {
        const device = this.devices.get(location.deviceId);
        return device?.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
               location.deviceId.toLowerCase().includes(this.searchTerm.toLowerCase());
      });
    }
    
    if (this.startDate) {
      const start = new Date(this.startDate);
      filtered = filtered.filter(location => new Date(location.timestamp) >= start);
    }
    
    if (this.endDate) {
      const end = new Date(this.endDate);
      end.setHours(23, 59, 59);
      filtered = filtered.filter(location => new Date(location.timestamp) <= end);
    }
    
    filtered.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
    
    this.filteredLocations = filtered;
    this.totalItems = this.filteredLocations.length;
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onDeviceChange(deviceId: string): void {
    this.selectedDeviceId = deviceId || null;
    this.loadLocations();
  }

  onDateChange(): void {
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.selectedDeviceId = null;
    this.startDate = '';
    this.endDate = '';
    this.loadLocations();
  }

  viewLocation(id: string): void {
    this.router.navigate(['/locations/detail', id]);
  }

  viewMap(): void {
    this.router.navigate(['/locations/map']);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }

  getDeviceName(deviceId: string): string {
    return this.devices.get(deviceId)?.name || deviceId.slice(0, 8);
  }

  formatDate(dateStr: string): string {
    return new Date(dateStr).toLocaleString();
  }
}