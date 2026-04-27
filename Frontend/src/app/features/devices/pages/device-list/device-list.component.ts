import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-device-list',
  templateUrl: './device-list.component.html',
  styleUrls: ['./device-list.component.scss']
})
export class DeviceListComponent implements OnInit, OnDestroy {
  devices: Device[] = [];
  filteredDevices: Device[] = [];
  isLoading = true;
  currentPage = 1;
  pageSize = 12;
  totalItems = 0;
  searchTerm = '';
  filterOnline: boolean | null = null;
  filterLowBattery: boolean | null = null;

  private subscriptions: Subscription[] = [];

  constructor(
    private deviceService: DeviceService,
    private authService: KeycloakAuthService,
    private loadingService: LoadingService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadDevices();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadDevices(): void {
    this.isLoading = true;
    const userId = this.authService.getCurrentUser()?.id || '';
    
    this.subscriptions.push(
      this.deviceService.getDevicesByUserId(userId).subscribe({
        next: (devices) => {
          this.devices = devices;
          this.applyFilters();
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading devices:', error);
          this.loadingService.error('Erreur lors du chargement des appareils');
          this.isLoading = false;
        }
      })
    );
  }

  applyFilters(): void {
    this.filteredDevices = this.devices.filter(device => {
      let match = true;
      
      if (this.searchTerm) {
        match = match && device.name.toLowerCase().includes(this.searchTerm.toLowerCase());
      }
      
      if (this.filterOnline !== null) {
        match = match && device.online === this.filterOnline;
      }
      
      if (this.filterLowBattery !== null) {
        match = match && (device.batteryLevel < 20) === this.filterLowBattery;
      }
      
      return match;
    });
    
    this.totalItems = this.filteredDevices.length;
  }

  onSearch(term: string): void {
    this.searchTerm = term;
    this.applyFilters();
  }

  onFilterChange(): void {
    this.applyFilters();
  }

  resetFilters(): void {
    this.searchTerm = '';
    this.filterOnline = null;
    this.filterLowBattery = null;
    this.applyFilters();
  }

  viewDevice(id: string): void {
    this.router.navigate(['/devices/detail', id]);
  }

  editDevice(id: string): void {
    this.router.navigate(['/devices/edit', id]);
  }

  deleteDevice(id: string): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet appareil ?')) {
      this.subscriptions.push(
        this.deviceService.deleteDevice(id).subscribe({
          next: () => {
            this.loadingService.success('Appareil supprimé avec succès');
            this.loadDevices();
          },
          error: (error) => {
            console.error('Error deleting device:', error);
            this.loadingService.error('Erreur lors de la suppression');
          }
        })
      );
    }
  }

  createDevice(): void {
    this.router.navigate(['/devices/create']);
  }

  onPageChange(page: number): void {
    this.currentPage = page;
  }
}