import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';

@Component({
  selector: 'app-admin-layout',
  templateUrl: './admin-layout.component.html',
  styleUrls: ['./admin-layout.component.scss']
})
export class AdminLayoutComponent implements OnInit, OnDestroy {
  isSidebarCollapsed = false;
  currentUser: any = null;
  private subscriptions: Subscription[] = [];

  adminMenuItems = [
    { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/admin/users', icon: '👥', label: 'Utilisateurs' },
    { path: '/admin/devices', icon: '📱', label: 'Appareils' },
    { path: '/admin/zones', icon: '📍', label: 'Zones' },
    { path: '/admin/settings', icon: '⚙️', label: 'Paramètres' },
    { path: '/admin/logs', icon: '📝', label: 'Logs' }
  ];

  constructor(private authService: KeycloakAuthService) {}

  ngOnInit(): void {
    this.subscriptions.push(
      this.authService.currentUser$.subscribe(user => {
        this.currentUser = user;
      })
    );
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  toggleSidebar(): void {
    this.isSidebarCollapsed = !this.isSidebarCollapsed;
  }

  logout(): void {
    this.authService.logout();
  }

  getCurrentYear(): number {
    return new Date().getFullYear();
  }
}