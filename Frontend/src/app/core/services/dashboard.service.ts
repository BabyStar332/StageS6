import { Injectable } from '@angular/core';
import { Observable, forkJoin, of } from 'rxjs';
import { map, catchError, tap } from 'rxjs/operators';
import { DeviceService } from './device.service';
import { UserService } from './user.service';
import { NotificationService } from './notification.service';
import { GeofenceZoneService } from './geofence-zone.service';
import { LocationService } from './location.service';
import { DashboardStats } from '@app/core/models/dashboard.model';

@Injectable({
  providedIn: 'root'
})
export class DashboardService {
  constructor(
    private deviceService: DeviceService,
    private userService: UserService,
    private notificationService: NotificationService,
    private geofenceZoneService: GeofenceZoneService,
    private locationService: LocationService
  ) {
    console.log('📊 DashboardService initialisé');
  }

  getDashboardStats(userId: string): Observable<DashboardStats> {
    console.log('%c📊 DashboardService.getDashboardStats()', 'color: #667eea; font-weight: bold');
    console.log(`  👤 UserId: ${userId}`);
    console.log(`  ⏰ Début: ${new Date().toLocaleTimeString()}`);
    
    const startTime = Date.now();
    
    return forkJoin({
      deviceStats: this.deviceService.getDeviceStatistics(userId).pipe(
        tap(stats => console.log(`  📱 DeviceStats: ${stats ? '✅ OK' : '❌ null'}`)),
        catchError(err => {
          console.error(`  ❌ Erreur DeviceStats:`, err);
          return of(null);
        })
      ),
      nniStats: this.userService.getNniStatistics().pipe(
        tap(stats => console.log(`  👥 NNIStats: ${stats ? '✅ OK' : '❌ null'}`)),
        catchError(err => {
          console.error(`  ❌ Erreur NNIStats:`, err);
          return of(null);
        })
      ),
      unreadCount: this.notificationService.countUnreadNotifications().pipe(
        tap(count => console.log(`  🔔 UnreadCount: ${count}`)),
        catchError(err => {
          console.error(`  ❌ Erreur UnreadCount:`, err);
          return of(0);
        })
      ),
      urgentAlerts: this.notificationService.getUrgentUnreadNotifications(24).pipe(
        map(alerts => alerts.length),
        tap(count => console.log(`  🚨 UrgentAlerts: ${count}`)),
        catchError(err => {
          console.error(`  ❌ Erreur UrgentAlerts:`, err);
          return of(0);
        })
      ),
      totalZones: this.geofenceZoneService.countZonesByUserId(userId).pipe(
        tap(count => console.log(`  📍 TotalZones: ${count}`)),
        catchError(err => {
          console.error(`  ❌ Erreur TotalZones:`, err);
          return of(0);
        })
      ),
      totalLocations: this.locationService.countLocationsByDeviceId('all').pipe(
        tap(count => console.log(`  🗺️ TotalLocations: ${count}`)),
        catchError(err => {
          console.error(`  ❌ Erreur TotalLocations:`, err);
          return of(0);
        })
      ),
      recentLocations: this.locationService.getRecentLocations(60).pipe(
        map(locations => locations.length),
        tap(count => console.log(`  🕐 RecentLocations (60min): ${count}`)),
        catchError(err => {
          console.error(`  ❌ Erreur RecentLocations:`, err);
          return of(0);
        })
      )
    }).pipe(
      tap(results => {
        const duration = Date.now() - startTime;
        console.log(`  ✅ Toutes les données reçues en ${duration}ms`);
        console.log(`  📊 Résultats bruts:`, {
          deviceStats: results.deviceStats ? 'present' : 'null',
          nniStats: results.nniStats ? 'present' : 'null',
          unreadCount: results.unreadCount,
          urgentAlerts: results.urgentAlerts,
          totalZones: results.totalZones,
          totalLocations: results.totalLocations,
          recentLocations: results.recentLocations
        });
      }),
      map(results => {
        const stats: DashboardStats = {
          totalDevices: results.deviceStats?.totalDevices || 0,
          activeDevices: results.deviceStats?.onlineDevices || 0,
          lowBatteryDevices: results.deviceStats?.lowBatteryDevices || 0,
          averageBattery: results.deviceStats?.onlinePercentage || 0,
          totalUsers: results.nniStats?.totalUsers || 0,
          usersWithNni: results.nniStats?.usersWithNni || 0,
          unreadNotifications: results.unreadCount || 0,
          urgentAlerts: results.urgentAlerts || 0,
          totalZones: results.totalZones || 0,
          activeZones: results.totalZones || 0,
          totalLocations: results.totalLocations || 0,
          recentLocations: results.recentLocations || 0
        };
        
        console.log(`  📊 DashboardStats finales:`, stats);
        return stats;
      })
    );
  }

  refreshDashboard(userId: string): Observable<DashboardStats> {
    console.log(`🔄 DashboardService.refreshDashboard() pour userId: ${userId}`);
    return this.getDashboardStats(userId);
  }
}