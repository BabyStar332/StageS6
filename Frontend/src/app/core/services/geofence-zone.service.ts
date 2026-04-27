import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { 
  GeofenceZone, 
  ZoneStatistics, 
  ZoneWithDistance, 
  ZoneWithLocationCount, 
  ZoneNameId,
  GeofenceZoneRequest 
} from '@app/core/models/geofence-zone.model';
import { PageResponse } from '@app/core/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class GeofenceZoneService {
  private apiUrl = `${environment.apiUrl}/geofence-zones`;

  constructor(private http: HttpClient) {}

  // ========== CRUD ==========

  createZone(zone: GeofenceZoneRequest): Observable<GeofenceZone> {
    return this.http.post<GeofenceZone>(this.apiUrl, zone);
  }

  getZoneById(id: string): Observable<GeofenceZone> {
    return this.http.get<GeofenceZone>(`${this.apiUrl}/${id}`);
  }

  getZoneByUserIdAndName(userId: string, name: string): Observable<GeofenceZone> {
    return this.http.get<GeofenceZone>(`${this.apiUrl}/user/${userId}/name/${name}`);
  }

  updateZone(id: string, zone: Partial<GeofenceZoneRequest>): Observable<GeofenceZone> {
    return this.http.put<GeofenceZone>(`${this.apiUrl}/${id}`, zone);
  }

  deleteZone(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  deleteAllZonesByUserId(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/user/${userId}`);
  }

  // ========== Recherches ==========

  getZonesByUserId(userId: string): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}`);
  }

  getZonesByUserIdPaged(userId: string, page: number, size: number): Observable<PageResponse<GeofenceZone>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<GeofenceZone>>(`${this.apiUrl}/user/${userId}/paged`, { params });
  }

  countZonesByUserId(userId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/user/${userId}/count`);
  }

  searchZonesByName(userId: string, keyword: string): Observable<GeofenceZone[]> {
    const params = new HttpParams().set('keyword', keyword);
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/search`, { params });
  }

  getZonesOrderedByName(userId: string): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/sorted`);
  }

  // ========== Gestion hiérarchique ==========

  getRootZones(userId: string): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/root`);
  }

  getChildZones(parentId: string): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/parent/${parentId}/children`);
  }

  getZonesWithHierarchy(userId: string): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/hierarchy`);
  }

  getZoneTree(userId: string): Observable<Map<GeofenceZone, GeofenceZone[]>> {
    return this.http.get<Map<GeofenceZone, GeofenceZone[]>>(`${this.apiUrl}/user/${userId}/tree`);
  }

  // ========== Recherches géographiques ==========

  findZonesContainingPoint(userId: string, latitude: number, longitude: number): Observable<GeofenceZone[]> {
    const params = new HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/contains-point`, { params });
  }

  findZonesWithinRadius(userId: string, latitude: number, longitude: number, radiusMeters: number): Observable<GeofenceZone[]> {
    const params = new HttpParams()
      .set('latitude', latitude)
      .set('longitude', longitude)
      .set('radiusMeters', radiusMeters);
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/within-radius`, { params });
  }

  findZonesOrderedByDistance(userId: string, latitude: number, longitude: number): Observable<ZoneWithDistance[]> {
    const params = new HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get<ZoneWithDistance[]>(`${this.apiUrl}/user/${userId}/ordered-by-distance`, { params });
  }

  findZonesInBoundingBox(userId: string, minLat: number, maxLat: number, minLon: number, maxLon: number): Observable<GeofenceZone[]> {
    const params = new HttpParams()
      .set('minLat', minLat)
      .set('maxLat', maxLat)
      .set('minLon', minLon)
      .set('maxLon', maxLon);
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/bounding-box`, { params });
  }

  // ========== Gestion du rayon ==========

  updateAllZonesRadius(userId: string, oldRadius: number, newRadius: number): Observable<number> {
    const params = new HttpParams().set('oldRadius', oldRadius).set('newRadius', newRadius);
    return this.http.patch<number>(`${this.apiUrl}/user/${userId}/radius/bulk`, null, { params });
  }

  getZonesByRadius(userId: string, radiusMeters: number): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/radius/${radiusMeters}`);
  }

  getZonesWithMinRadius(userId: string, minRadius: number): Observable<GeofenceZone[]> {
    const params = new HttpParams().set('minRadius', minRadius);
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/radius/min`, { params });
  }

  // ========== Statistiques ==========

  getZonesWithLocationStats(userId: string): Observable<ZoneWithLocationCount[]> {
    return this.http.get<ZoneWithLocationCount[]>(`${this.apiUrl}/user/${userId}/location-stats`);
  }

  getZoneNamesAndIds(userId: string): Observable<ZoneNameId[]> {
    return this.http.get<ZoneNameId[]>(`${this.apiUrl}/user/${userId}/names-ids`);
  }

  countRootZones(userId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/user/${userId}/root/count`);
  }

  getZonesWithoutLocations(userId: string): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/user/${userId}/without-locations`);
  }

  getZoneStatistics(userId: string): Observable<ZoneStatistics> {
    return this.http.get<ZoneStatistics>(`${this.apiUrl}/user/${userId}/statistics`);
  }

  // ========== Validation ==========

  isPointInZone(zoneId: string, latitude: number, longitude: number): Observable<boolean> {
    const params = new HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.get<boolean>(`${this.apiUrl}/${zoneId}/contains-point`, { params });
  }

  findOverlappingZones(zoneId: string): Observable<GeofenceZone[]> {
    return this.http.get<GeofenceZone[]>(`${this.apiUrl}/${zoneId}/overlapping`);
  }

  validateCoordinates(latitude: number, longitude: number): Observable<void> {
    const params = new HttpParams().set('latitude', latitude).set('longitude', longitude);
    return this.http.post<void>(`${this.apiUrl}/validate-coordinates`, null, { params });
  }

  validateRadius(radius: number): Observable<void> {
    const params = new HttpParams().set('radius', radius);
    return this.http.post<void>(`${this.apiUrl}/validate-radius`, null, { params });
  }
}