import { Injectable } from '@angular/core';
import { Subject } from 'rxjs';
import { Http, CoreTypes } from '@nativescript/core';
import {
  enableLocationRequest,
  getCurrentLocation,
  watchLocation,
  clearWatch,
  Location
} from '@nativescript/geolocation';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private locationSubject = new Subject<any>();
  public location$ = this.locationSubject.asObservable();
  private watchId: number | null = null;

  constructor() {}

  async startWatching(deviceId: string): Promise<void> {
    console.log('📍 Démarrage surveillance GPS...');
    try {
      // ✅ Correction : enableLocationRequest à la place de hasPermissions/requestPermissions
      await enableLocationRequest();

      this.watchId = await watchLocation(
        async (location: Location) => {
          await this.processLocation(deviceId, location);
        },
        (error: Error) => {
          console.error('❌ Erreur GPS:', error);
        },
        {
          desiredAccuracy: CoreTypes.Accuracy.high,
          updateDistance: 10,
          minimumUpdateTime: 10000
        }
      );
      console.log('✅ Surveillance GPS démarrée, watchId:', this.watchId);
    } catch (error) {
      console.error('❌ Erreur démarrage GPS:', error);
    }
  }

  private async processLocation(deviceId: string, location: Location): Promise<void> {
    try {
      const locationData = {
        deviceId: deviceId,
        latitude: location.latitude,
        longitude: location.longitude,
        accuracy: location.horizontalAccuracy,
        speed: location.speed || null,
        altitude: location.altitude || null,
        timestamp: new Date().toISOString(),
        isMoving: (location.speed || 0) > 0.5
      };
      this.locationSubject.next(locationData);
      console.log(`📍 Position: ${location.latitude.toFixed(6)}, ${location.longitude.toFixed(6)}`);
      await this.sendLocationToBackend(locationData);
    } catch (error) {
      console.error('❌ Erreur traitement position:', error);
    }
  }

  private async sendLocationToBackend(locationData: any): Promise<void> {
    try {
      const response = await Http.request({
        url: `${environment.apiUrl}/locations`,
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        content: JSON.stringify(locationData),
        timeout: 10000
      });
      if (response.statusCode !== 200 && response.statusCode !== 201) {
        console.warn('⚠️ Erreur envoi position status:', response.statusCode);
      } else {
        console.log('✅ Position envoyée au serveur');
      }
    } catch (error) {
      console.error('❌ Erreur envoi position:', error);
    }
  }

  stopWatching(): void {
    if (this.watchId !== null) {
      clearWatch(this.watchId);
      this.watchId = null;
      console.log('⏹️ Surveillance GPS arrêtée');
    }
  }
}