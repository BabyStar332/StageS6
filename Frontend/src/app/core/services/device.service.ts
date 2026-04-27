import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import { Device, DeviceStatistics, DeviceRequest, DeviceFilter } from '@app/core/models/device.model';
import { PageResponse } from '@app/core/models/common.model';

@Injectable({
  providedIn: 'root'
})
export class DeviceService {
  private apiUrl = `${environment.apiUrl}/devices`;

  constructor(private http: HttpClient) {}

  // ========== CRUD ==========

  getAllDevices(filter?: DeviceFilter, page?: number, size?: number): Observable<Device[]> {
    let params = new HttpParams();
    if (filter?.search) params = params.set('search', filter.search);
    if (filter?.online !== undefined) params = params.set('online', filter.online);
    if (filter?.lowBattery !== undefined) params = params.set('lowBattery', filter.lowBattery);
    if (filter?.weakGps !== undefined) params = params.set('weakGps', filter.weakGps);
    if (page !== undefined) params = params.set('page', page);
    if (size !== undefined) params = params.set('size', size);
    
    return this.http.get<Device[]>(this.apiUrl, { params });
  }

  getDevicesPaged(page: number, size: number, sort?: string): Observable<PageResponse<Device>> {
    let params = new HttpParams().set('page', page).set('size', size);
    if (sort) params = params.set('sort', sort);
    return this.http.get<PageResponse<Device>>(`${this.apiUrl}/paged`, { params });
  }

  getDeviceById(id: string): Observable<Device> {
    return this.http.get<Device>(`${this.apiUrl}/${id}`);
  }

  getDeviceByPhoneReference(phoneReference: string): Observable<Device> {
    return this.http.get<Device>(`${this.apiUrl}/phone/${phoneReference}`);
  }

  createDevice(device: DeviceRequest): Observable<Device> {
    return this.http.post<Device>(this.apiUrl, device);
  }

  updateDevice(id: string, device: Partial<DeviceRequest>): Observable<Device> {
    return this.http.put<Device>(`${this.apiUrl}/${id}`, device);
  }

  deleteDevice(id: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${id}`);
  }

  deleteAllDevicesByUserId(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/user/${userId}`);
  }

  // ========== Recherches par utilisateur ==========

  getDevicesByUserId(userId: string): Observable<Device[]> {
    return this.http.get<Device[]>(`${this.apiUrl}/user/${userId}`);
  }

  getDevicesByUserIdPaged(userId: string, page: number, size: number): Observable<PageResponse<Device>> {
    const params = new HttpParams().set('page', page).set('size', size);
    return this.http.get<PageResponse<Device>>(`${this.apiUrl}/user/${userId}/paged`, { params });
  }

  countDevicesByUserId(userId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/user/${userId}/count`);
  }

  deviceExistsForUser(userId: string, deviceId: string): Observable<boolean> {
    const params = new HttpParams().set('deviceId', deviceId);
    return this.http.get<boolean>(`${this.apiUrl}/user/${userId}/exists`, { params });
  }

  // ========== Gestion du status en ligne ==========

  updateDeviceOnlineStatus(id: string, online: boolean): Observable<void> {
    const params = new HttpParams().set('online', online);
    return this.http.patch<void>(`${this.apiUrl}/${id}/online`, null, { params });
  }

  updateDeviceConnection(phoneReference: string): Observable<void> {
    return this.http.patch<void>(`${this.apiUrl}/phone/${phoneReference}/connection`, null);
  }

  updateAllDevicesOnlineStatus(userId: string, online: boolean): Observable<void> {
    const params = new HttpParams().set('online', online);
    return this.http.patch<void>(`${this.apiUrl}/user/${userId}/online`, null, { params });
  }

  getAllOnlineDevices(): Observable<Device[]> {
    return this.http.get<Device[]>(`${this.apiUrl}/online`);
  }

  getOnlineDevicesByUserId(userId: string): Observable<Device[]> {
    return this.http.get<Device[]>(`${this.apiUrl}/user/${userId}/online`);
  }

  checkAndUpdateTimeoutDevices(timeoutMinutes: number): Observable<void> {
    const params = new HttpParams().set('timeoutMinutes', timeoutMinutes);
    return this.http.post<void>(`${this.apiUrl}/check-timeout`, null, { params });
  }

  // ========== Gestion de la batterie ==========

  updateBatteryLevel(phoneReference: string, batteryLevel: number): Observable<void> {
    const params = new HttpParams().set('batteryLevel', batteryLevel);
    return this.http.patch<void>(`${this.apiUrl}/phone/${phoneReference}/battery`, null, { params });
  }

  getDevicesWithLowBattery(threshold: number = 20): Observable<Device[]> {
    const params = new HttpParams().set('threshold', threshold);
    return this.http.get<Device[]>(`${this.apiUrl}/battery/low`, { params });
  }

  // ========== Gestion du signal GPS ==========

  updateGpsSignal(phoneReference: string, signal: 'STRONG' | 'GOOD' | 'WEAK' | 'NONE'): Observable<void> {
    const params = new HttpParams().set('signal', signal);
    return this.http.patch<void>(`${this.apiUrl}/phone/${phoneReference}/gps`, null, { params });
  }

  getDevicesWithWeakGpsSignal(): Observable<Device[]> {
    return this.http.get<Device[]>(`${this.apiUrl}/gps/weak`);
  }

  getDevicesWithLowBatteryAndWeakGps(batteryThreshold: number = 20): Observable<Device[]> {
    const params = new HttpParams().set('batteryThreshold', batteryThreshold);
    return this.http.get<Device[]>(`${this.apiUrl}/gps/battery-low`, { params });
  }

  // ========== Métriques complètes ==========

  updateDeviceMetrics(
    phoneReference: string,
    online: boolean,
    batteryLevel: number,
    gpsSignal: 'STRONG' | 'GOOD' | 'WEAK' | 'NONE'
  ): Observable<void> {
    const params = new HttpParams()
      .set('online', online)
      .set('batteryLevel', batteryLevel)
      .set('gpsSignal', gpsSignal);
    return this.http.put<void>(`${this.apiUrl}/phone/${phoneReference}/metrics`, null, { params });
  }

  // ========== Statistiques ==========

  getDeviceStatistics(userId: string): Observable<DeviceStatistics> {
    return this.http.get<DeviceStatistics>(`${this.apiUrl}/user/${userId}/statistics`);
  }

  countOnlineDevicesByUserId(userId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/user/${userId}/online/count`);
  }

  countOfflineDevicesByUserId(userId: string): Observable<number> {
    return this.http.get<number>(`${this.apiUrl}/user/${userId}/offline/count`);
  }

  // ========== Requêtes complexes ==========

  getDevicesWithLatestLocations(userId: string): Observable<Device[]> {
    return this.http.get<Device[]>(`${this.apiUrl}/user/${userId}/with-locations`);
  }

  cleanupOrphanDevices(validUserIds: string[]): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/cleanup/orphan`, { body: validUserIds });
  }
}