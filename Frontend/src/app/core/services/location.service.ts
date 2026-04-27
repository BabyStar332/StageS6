import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { 
  Location, 
  LocationWithDistance, 
  SpeedSegment, 
  HourlyStats, 
  ZoneTimeSpent, 
  ZoneTransition,
  LocationRequest,
  LocationFilter
} from '@app/core/models/location.model';
import { PageResponse } from '@app/core/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class LocationService {
  private apiUrl = `${environment.apiUrl}/locations`;

  constructor(private http: HttpClient) {}

  // ========== CRUD ==========

  createLocation(location: LocationRequest): Observable<Location> {
    return this.http.post<Location>(this.apiUrl, location);
  }

  recordLocation(deviceId: string, latitude: number, longitude: number): Observable<Location> {
    const params = new HttpParams()
      .set('deviceId', deviceId)
      .set('latitude', latitude)
      .set('longitude', longitude);
    return this.http.post<Location>(`${this.apiUrl}/record`, null, { params });
  }

  recordLocationsBatch(locations: LocationRequest[]): Observable<Location[]> {
    return this.http.post<Location[]>(`${this.apiUrl}/batch`, locations);
  }

  getLocationById(id: string): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/${id}`);
  }

  updateLocation(id: string, location: Partial<LocationRequest>): Observable<Location> {
    return this.http.put<Location>(`${this.apiUrl}/${id}`, location);
  }

  deleteLocation(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  deleteAllLocationsByDeviceId(deviceId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/device/${deviceId}`);
  }

  // ========== Recherches par appareil ==========

  getLocationsByDeviceId(deviceId: string): Observable<Location[]> {
    return this.http.get<Location[]>(`${this.apiUrl}/device/${deviceId}`);
  }

  getLocationsByDeviceIdPaged(deviceId: string, page: number, size: number): Observable<PageResponse<Location>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<Location>>(`${this.apiUrl}/device/${deviceId}/paged`, { params });
  }

  getLastLocation(deviceId: string): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/device/${deviceId}/last`);
  }

  getFirstLocation(deviceId: string): Observable<Location> {
    return this.http.get<Location>(`${this.apiUrl}/device/${deviceId}/first`);
  }

  countLocationsByDeviceId(deviceId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/device/${deviceId}/count`);
  }

  getLocationsByDeviceIdAndPeriod(deviceId: string, startDate: string, endDate: string): Observable<Location[]> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<Location[]>(`${this.apiUrl}/device/${deviceId}/period`, { params });
  }

  // ========== Recherches temporelles ==========

  getRecentLocations(minutes: number): Observable<Location[]> {
    const params = new HttpParams().set('minutes', minutes);
    return this.http.get<Location[]>(`${this.apiUrl}/recent`, { params });
  }

  getLocationsBetweenDates(startDate: string, endDate: string): Observable<Location[]> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<Location[]>(`${this.apiUrl}/between`, { params });
  }

  // ========== Recherches géographiques ==========

  findLocationsWithinRadius(latitude: number, longitude: number, radiusMeters: number): Observable<Location[]> {
    const params = new HttpParams()
      .set('latitude', latitude)
      .set('longitude', longitude)
      .set('radiusMeters', radiusMeters);
    return this.http.get<Location[]>(`${this.apiUrl}/within-radius`, { params });
  }

  findLocationsInBoundingBox(minLat: number, maxLat: number, minLon: number, maxLon: number): Observable<Location[]> {
    const params = new HttpParams()
      .set('minLat', minLat)
      .set('maxLat', maxLat)
      .set('minLon', minLon)
      .set('maxLon', maxLon);
    return this.http.get<Location[]>(`${this.apiUrl}/bounding-box`, { params });
  }

  findLocationsOrderedByDistance(deviceId: string, latitude: number, longitude: number): Observable<LocationWithDistance[]> {
    const params = new HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get<LocationWithDistance[]>(`${this.apiUrl}/device/${deviceId}/ordered-by-distance`, { params });
  }

  // ========== Analyses ==========

  calculateTotalDistance(deviceId: string, startDate: string, endDate: string): Observable<number> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<number>(`${this.apiUrl}/device/${deviceId}/distance`, { params });
  }

  calculateTotalDistanceKm(deviceId: string, startDate: string, endDate: string): Observable<number> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<number>(`${this.apiUrl}/device/${deviceId}/distance/km`, { params });
  }

  calculateAverageSpeed(deviceId: string, startDate: string, endDate: string): Observable<number> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<number>(`${this.apiUrl}/device/${deviceId}/average-speed`, { params });
  }

  calculateAverageSpeedKmh(deviceId: string, startDate: string, endDate: string): Observable<number> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<number>(`${this.apiUrl}/device/${deviceId}/average-speed/kmh`, { params });
  }

  calculateSpeeds(deviceId: string): Observable<SpeedSegment[]> {
    return this.http.get<SpeedSegment[]>(`${this.apiUrl}/device/${deviceId}/speeds`);
  }

  isDeviceStationary(deviceId: string, minutesThreshold: number = 5): Observable<boolean> {
    const params = new HttpParams().set('minutesThreshold', minutesThreshold);
    return this.http.get<boolean>(`${this.apiUrl}/device/${deviceId}/is-stationary`, { params });
  }

  findStationaryPeriods(deviceId: string, tolerance: number, durationMinutes: number): Observable<Location[]> {
    const params = new HttpParams()
      .set('tolerance', tolerance)
      .set('durationMinutes', durationMinutes);
    return this.http.get<Location[]>(`${this.apiUrl}/device/${deviceId}/stationary`, { params });
  }

  // ========== Statistiques horaires ==========

  getHourlyLocationStats(deviceId: string, startDate: string, endDate: string): Observable<HourlyStats[]> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<HourlyStats[]>(`${this.apiUrl}/device/${deviceId}/hourly-stats`, { params });
  }

  // ========== Analyses de zones ==========

  findDevicesInZone(zoneId: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/zone/${zoneId}/devices`);
  }

  calculateTimeSpentInZones(deviceId: string): Observable<ZoneTimeSpent[]> {
    return this.http.get<ZoneTimeSpent[]>(`${this.apiUrl}/device/${deviceId}/zone-time`);
  }

  detectZoneTransitions(deviceId: string, startDate: string, endDate: string): Observable<ZoneTransition[]> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<ZoneTransition[]>(`${this.apiUrl}/device/${deviceId}/zone-transitions`, { params });
  }

  getLocationsOutsideZones(): Observable<Location[]> {
    return this.http.get<Location[]>(`${this.apiUrl}/outside-zones`);
  }

  getLocationsOutsideZonesByDeviceId(deviceId: string): Observable<Location[]> {
    return this.http.get<Location[]>(`${this.apiUrl}/device/${deviceId}/outside-zones`);
  }

  // ========== Maintenance ==========

  cleanupOldLocations(retentionDays: number): Observable<number> {
    const params = new HttpParams().set('retentionDays', retentionDays);
    return this.http.delete<number>(`${this.apiUrl}/cleanup`, { params });
  }

  deleteDuplicateLocations(thresholdSeconds: number): Observable<number> {
    const params = new HttpParams().set('thresholdSeconds', thresholdSeconds);
    return this.http.delete<number>(`${this.apiUrl}/duplicates`, { params });
  }

  exportLocations(deviceId: string, startDate: string, endDate: string): Observable<any[]> {
    const params = new HttpParams().set('start', startDate).set('end', endDate);
    return this.http.get<any[]>(`${this.apiUrl}/device/${deviceId}/export`, { params });
  }

  getLatestLocationPerDevice(): Observable<Map<string, Location>> {
    return this.http.get<Map<string, Location>>(`${this.apiUrl}/latest-per-device`);
  }
}