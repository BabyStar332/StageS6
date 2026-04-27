import { Component } from '@angular/core';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';

interface MenuItem {
  path: string;
  icon: string;
  label: string;
  roles?: string[];
}

@Component({
  selector: 'app-sidebar',
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.scss']
})
export class SidebarComponent {
  isCollapsed = false;
  
  menuItems: MenuItem[] = [
    { path: '/dashboard', icon: '📊', label: 'Dashboard' },
    { path: '/devices', icon: '📱', label: 'Appareils' },
    { path: '/geofence', icon: '📍', label: 'Zones' },
    { path: '/locations', icon: '🗺️', label: 'Localisations' },
    { path: '/notifications', icon: '🔔', label: 'Notifications' },
    { path: '/users', icon: '👥', label: 'Utilisateurs', roles: ['ADMIN'] }
  ];

  constructor(private authService: KeycloakAuthService) {}

  toggleSidebar(): void {
    this.isCollapsed = !this.isCollapsed;
  }

  hasAccess(item: MenuItem): boolean {
    if (!item.roles || item.roles.length === 0) {
      return true;
    }
    return item.roles.some(role => this.authService.hasRole(role));
  }
}