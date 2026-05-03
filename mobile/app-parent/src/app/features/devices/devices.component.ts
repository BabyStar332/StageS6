import { Component, OnInit, OnDestroy } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Subject } from 'rxjs';
import { takeUntil } from 'rxjs/operators';
import { DeviceService } from '../../core/services/device.service';
import { Device } from '../../core/models';

@Component({
  selector: 'app-devices',
  templateUrl: './devices.component.html',
  styleUrls: ['./devices.component.css']
})
export class DevicesComponent implements OnInit, OnDestroy {
  devices: Device[] = [];
  isLoading: boolean = true;
  errorMessage: string = '';
  private destroy$ = new Subject<void>();

  constructor(
    private deviceService: DeviceService,
    private routerExtensions: RouterExtensions
  ) {}

  ngOnInit(): void {
    // Écouter les changements d'appareils via le BehaviorSubject
    this.deviceService.devices$.pipe(takeUntil(this.destroy$)).subscribe({
      next: (devices) => {
        this.devices = devices;
        this.isLoading = false;
        console.log('📱 Appareils chargés dans la liste:', devices.length);
        
        if (devices.length === 0) {
          console.log('💡 Aucun appareil pour le moment. Les appareils s\'ajouteront automatiquement quand un enfant installera l\'application.');
        }
      },
      error: (err) => {
        console.error('❌ Erreur chargement appareils:', err);
        this.errorMessage = 'Erreur lors du chargement des appareils';
        this.isLoading = false;
      }
    });
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }

  onBack(): void {
    this.routerExtensions.back();
  }

  onDeviceTap(id: string): void {
    if (!id) {
      console.error('❌ Device ID is undefined');
      return;
    }
    console.log('🔍 Navigation vers appareil:', id);
    this.routerExtensions.navigate(['/devices', id]);
  }

  onRefresh(): void {
    console.log('🔄 Rafraîchissement de la liste des appareils...');
    this.isLoading = true;
    this.errorMessage = '';
    this.deviceService.refreshDevices();
  }

  // Méthode pour vérifier si un appareil est cliquable
  isDeviceClickable(device: Device): boolean {
    // Un appareil est cliquable seulement s'il est en ligne
    return device.online === true;
  }

  // Méthode pour obtenir la classe CSS selon le statut
  getDeviceStatusClass(device: Device): string {
    if (!device.online) return 'offline';
    if (device.batteryLevel < 15) return 'low-battery';
    return 'online';
  }

  // Méthode pour formater la dernière connexion
  getLastConnectionText(device: Device): string {
    if (!device.lastConnection) return 'Jamais';
    
    const lastDate = new Date(device.lastConnection);
    const now = new Date();
    const diffMinutes = Math.floor((now.getTime() - lastDate.getTime()) / 60000);
    
    if (diffMinutes < 1) return 'À l\'instant';
    if (diffMinutes < 60) return `Il y a ${diffMinutes} min`;
    if (diffMinutes < 1440) return `Il y a ${Math.floor(diffMinutes / 60)}h`;
    return `Il y a ${Math.floor(diffMinutes / 1440)}j`;
  }

  // Méthode pour obtenir la couleur de la batterie
  getBatteryColor(level: number): string {
    if (level >= 50) return '#10b981';
    if (level >= 20) return '#f59e0b';
    return '#ef4444';
  }
}