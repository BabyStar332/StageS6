import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { DashboardService } from '@app/core/services/dashboard.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { DashboardStats } from '@app/core/models/dashboard.model';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})

export class DashboardComponent implements OnInit, OnDestroy {
  stats: DashboardStats | null = null;
  isLoading = true;
  private subscriptions: Subscription[] = [];
  currentUserId = '';

  constructor(
    private dashboardService: DashboardService,
    private authService: KeycloakAuthService
  ) {
    console.log('%c📊 DashboardComponent - CONSTRUCTEUR', 'color: #667eea; font-weight: bold');
    console.log('   Timestamp:', new Date().toLocaleTimeString());
  }

  ngOnInit(): void {
    console.log('%c📊 DashboardComponent - ngOnInit', 'color: #667eea; font-weight: bold');
    console.log('   ⏰ Début initialisation');
    
    const user = this.authService.getCurrentUser();
    this.currentUserId = user?.id || '';
    
    console.log('   👤 Utilisateur connecté:', user?.username || 'aucun');
    console.log('   🆔 User ID:', this.currentUserId);
    console.log('   🔑 Token présent:', !!this.authService.getAccessToken());
    console.log('   ✅ Authentifié:', this.authService.isAuthenticated());
    
    this.loadDashboardStats();
  }

  ngOnDestroy(): void {
    console.log('%c📊 DashboardComponent - ngOnDestroy', 'color: #667eea; font-weight: bold');
    console.log(`   Nettoyage de ${this.subscriptions.length} souscription(s)`);
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadDashboardStats(): void {
    const startTime = Date.now();
    console.log('%c📊 loadDashboardStats() - Début chargement', 'color: #667eea; font-weight: bold');
    console.log(`   👤 UserId: ${this.currentUserId}`);
    console.log(`   ⏰ Début: ${new Date().toLocaleTimeString()}`);
    
    this.isLoading = true;
    
    this.subscriptions.push(
      this.dashboardService.getDashboardStats(this.currentUserId).subscribe({
        next: (stats) => {
          const duration = Date.now() - startTime;
          console.log(`%c📊 loadDashboardStats() - SUCCÈS (${duration}ms)`, 'color: #10b981; font-weight: bold');
          console.log('   📈 Statistiques reçues:', {
            totalDevices: stats.totalDevices,
            activeDevices: stats.activeDevices,
            lowBatteryDevices: stats.lowBatteryDevices,
            averageBattery: stats.averageBattery,
            totalUsers: stats.totalUsers,
            usersWithNni: stats.usersWithNni,
            unreadNotifications: stats.unreadNotifications,
            urgentAlerts: stats.urgentAlerts,
            totalZones: stats.totalZones,
            totalLocations: stats.totalLocations,
            recentLocations: stats.recentLocations
          });
          this.stats = stats;
          this.isLoading = false;
          console.log('   ✅ Dashboard mis à jour');
        },
        error: (err) => {
          const duration = Date.now() - startTime;
          console.error(`%c📊 loadDashboardStats() - ERREUR (${duration}ms)`, 'color: #ef4444; font-weight: bold');
          console.error('   ❌ Erreur détaillée:', err);
          console.error('   Message:', err.message || 'Aucun message');
          this.isLoading = false;
          console.log('   ⚠️ Dashboard en mode erreur');
        }
      })
    );
  }

  refresh(): void {
    console.log('%c🔄 refresh() - Rafraîchissement manuel demandé', 'color: #f59e0b; font-weight: bold');
    this.loadDashboardStats();
  }
}