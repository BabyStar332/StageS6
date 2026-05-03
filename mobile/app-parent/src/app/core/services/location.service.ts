import { Injectable } from '@angular/core';
import { Observable, from, of } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Http } from '@nativescript/core';
import { Location } from '../models';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl = `${environment.apiUrl}/locations`;

  constructor(private authService: AuthService) {}

  getLatestLocation(deviceId: string): Observable<Location | null> {
    const token = this.authService.getAccessToken();
    if (!token) return of(null);

    const promise = Http.request({
      url: `${this.apiUrl}/device/${deviceId}/last`,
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
      console.error(`Error fetching last location for ${deviceId}`, err);
      return null;
    });

    return from(promise);
  }

  getHistory(deviceId: string, start: Date, end: Date): Observable<Location[]> {
    const token = this.authService.getAccessToken();
    if (!token) return of([]);

    const params = `?start=${encodeURIComponent(start.toISOString())}&end=${encodeURIComponent(end.toISOString())}`;
    
    const promise = Http.request({
      url: `${this.apiUrl}/device/${deviceId}/period${params}`,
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
      return content ? JSON.parse(content) : [];
    }).catch(err => {
      console.error(`Error fetching history for ${deviceId}`, err);
      return [];
    });

    return from(promise);
  }
}