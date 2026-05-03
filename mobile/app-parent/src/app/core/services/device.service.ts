import { Injectable } from '@angular/core';
import { Observable, from, of, BehaviorSubject } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Http } from '@nativescript/core';
import { Device, DeviceStatistics } from '../../core/models';
import { AuthService } from '../../core/services/auth.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  private apiUrl = `${environment.apiUrl}/devices`;
  private devicesSubject = new BehaviorSubject<Device[]>([]);
  public devices$ = this.devicesSubject.asObservable();

  constructor(private authService: AuthService) {
    // Charger les appareils au démarrage
    this.loadDevices();
    
    // Recharger quand l'utilisateur change
    this.authService.currentUser$.subscribe(() => {
      this.loadDevices();
    });
  }

  loadDevices(): void {
    const userId = this.authService.currentUserValue?.id;
    if (!userId) {
      console.log('No userId, setting empty devices');
      this.devicesSubject.next([]);
      return;
    }

    const token = this.authService.getAccessToken();
    if (!token) {
      console.log('No token, setting empty devices');
      this.devicesSubject.next([]);
      return;
    }

    console.log('🔄 Loading devices for user:', userId);
    
    Http.request({
      url: `${this.apiUrl}/user/${userId}`,
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      const content = response.content.toString();
      const devices = content ? JSON.parse(content) : [];
      console.log('✅ Devices loaded:', devices.length);
      this.devicesSubject.next(devices);
    }).catch(err => {
      console.error('❌ Error fetching devices:', err);
      this.devicesSubject.next([]);
    });
  }

  getDevices(): Observable<Device[]> {
    return this.devices$;
  }

  refreshDevices(): void {
    console.log('🔄 Refreshing devices...');
    this.loadDevices();
  }

  getDeviceById(id: string): Observable<Device | null> {
    const token = this.authService.getAccessToken();
    if (!token) return of(null);

    const promise = Http.request({
      url: `${this.apiUrl}/${id}`,
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      const content = response.content.toString();
      return content ? JSON.parse(content) : null;
    }).catch(err => {
      console.error(`Error fetching device ${id}`, err);
      return null;
    });

    return from(promise);
  }

  getStatistics(): Observable<DeviceStatistics> {
    const userId = this.authService.currentUserValue?.id;
    if (!userId) {
      return of({
        totalDevices: 0,
        onlineDevices: 0,
        offlineDevices: 0,
        lowBatteryDevices: 0,
        onlinePercentage: 0
      });
    }

    const token = this.authService.getAccessToken();
    if (!token) {
      return of({
        totalDevices: 0,
        onlineDevices: 0,
        offlineDevices: 0,
        lowBatteryDevices: 0,
        onlinePercentage: 0
      });
    }

    const promise = Http.request({
      url: `${this.apiUrl}/user/${userId}/statistics`,
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      const content = response.content.toString();
      return content ? JSON.parse(content) : {
        totalDevices: 0,
        onlineDevices: 0,
        offlineDevices: 0,
        lowBatteryDevices: 0,
        onlinePercentage: 0
      };
    }).catch(err => {
      console.error('Error fetching statistics', err);
      return {
        totalDevices: 0,
        onlineDevices: 0,
        offlineDevices: 0,
        lowBatteryDevices: 0,
        onlinePercentage: 0
      };
    });

    return from(promise);
  }

  addDevice(device: Partial<Device>): Observable<Device | null> {
    const token = this.authService.getAccessToken();
    if (!token) {
      console.error('No auth token available');
      return of(null);
    }

    console.log('Adding device:', device);
    
    const promise = Http.request({
      url: `${this.apiUrl}`,
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      content: JSON.stringify(device)
    }).then(response => {
      console.log('Add device response status:', response.statusCode);
      
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      
      const content = response.content.toString();
      console.log('Add device response:', content);
      
      // Rafraîchir la liste
      this.refreshDevices();
      
      return content ? JSON.parse(content) : null;
    }).catch(err => {
      console.error('Error adding device:', err);
      return null;
    });

    return from(promise);
  }

  updateDevice(id: string, data: Partial<Device>): Observable<Device | null> {
    const token = this.authService.getAccessToken();
    if (!token) return of(null);

    const promise = Http.request({
      url: `${this.apiUrl}/${id}`,
      method: 'PUT',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      content: JSON.stringify(data)
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      const content = response.content.toString();
      this.refreshDevices();
      return content ? JSON.parse(content) : null;
    }).catch(err => {
      console.error(`Error updating device ${id}`, err);
      return null;
    });

    return from(promise);
  }

  deleteDevice(id: string): Observable<boolean> {
    const token = this.authService.getAccessToken();
    if (!token) return of(false);

    const promise = Http.request({
      url: `${this.apiUrl}/${id}`,
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      this.refreshDevices();
      return response.statusCode >= 200 && response.statusCode < 300;
    }).catch(err => {
      console.error(`Error deleting device ${id}`, err);
      return false;
    });

    return from(promise);
  }

  toggleOnline(id: string): Observable<boolean> {
    const token = this.authService.getAccessToken();
    if (!token) return of(false);

    const promise = Http.request({
      url: `${this.apiUrl}/${id}/online`,
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      content: JSON.stringify({ online: true })
    }).then(response => {
      this.refreshDevices();
      return response.statusCode >= 200 && response.statusCode < 300;
    }).catch(err => {
      console.error(`Error toggling online for ${id}`, err);
      return false;
    });

    return from(promise);
  }
}