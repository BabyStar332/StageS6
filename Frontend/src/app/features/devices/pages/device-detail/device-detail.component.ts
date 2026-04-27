import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { DeviceService } from '@app/core/services/device.service';
import { LocationService } from '@app/core/services/location.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Device } from '@app/core/models/device.model';
import { Location } from '@app/core/models/location.model';

@Component({
  selector: 'app-device-detail',
  templateUrl: './device-detail.component.html',
  styleUrls: ['./device-detail.component.scss']
})
export class DeviceDetailComponent implements OnInit, OnDestroy {
  device: Device | null = null;
  locations: Location[] = [];
  isLoading = true;
  private subscriptions: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private deviceService: DeviceService,
    private locationService: LocationService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadDevice(id);
      this.loadLocations(id);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadDevice(id: string): void {
    this.subscriptions.push(
      this.deviceService.getDeviceById(id).subscribe({
        next: (device) => {
          this.device = device;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading device:', error);
          this.loadingService.error('Appareil non trouvé');
          this.router.navigate(['/devices']);
        }
      })
    );
  }

  loadLocations(deviceId: string): void {
    this.subscriptions.push(
      this.locationService.getLocationsByDeviceId(deviceId).subscribe({
        next: (locations) => {
          this.locations = locations.slice(0, 10);
        },
        error: (error) => {
          console.error('Error loading locations:', error);
        }
      })
    );
  }

  goBack(): void {
    this.router.navigate(['/devices']);
  }

  edit(): void {
    if (this.device) {
      this.router.navigate(['/devices/edit', this.device.id]);
    }
  }

  deleteDevice(): void {
    if (this.device && confirm('Êtes-vous sûr de vouloir supprimer cet appareil ?')) {
      this.subscriptions.push(
        this.deviceService.deleteDevice(this.device.id).subscribe({
          next: () => {
            this.loadingService.success('Appareil supprimé avec succès');
            this.router.navigate(['/devices']);
          },
          error: (error) => {
            console.error('Error deleting device:', error);
            this.loadingService.error('Erreur lors de la suppression');
          }
        })
      );
    }
  }

  getBatteryColor(level: number): string {
    if (level >= 70) return '#10b981';
    if (level >= 30) return '#f59e0b';
    return '#ef4444';
  }

  getBatteryIcon(level: number): string {
    if (level >= 90) return '🔋';
    if (level >= 50) return '🔋';
    if (level >= 20) return '🪫';
    return '⚠️';
  }

  getStatusIcon(online: boolean): string {
    return online ? '🟢' : '🔴';
  }

  getStatusText(online: boolean): string {
    return online ? 'En ligne' : 'Hors ligne';
  }

  getGpsSignalIcon(signal: string): string {
    const icons: Record<string, string> = {
      'STRONG': '🟢',
      'GOOD': '🟡',
      'WEAK': '🟠',
      'NONE': '🔴'
    };
    return icons[signal] || '⚪';
  }
}