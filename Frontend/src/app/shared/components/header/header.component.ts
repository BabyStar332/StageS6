import { Component, OnInit, OnDestroy } from '@angular/core';
import { Router, NavigationEnd } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter } from 'rxjs/operators';
import { KeycloakAuthService, KeycloakUser } from '@app/core/services/keycloak-auth.service';
import { NotificationService } from '@app/core/services/notification.service';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss']
})
export class HeaderComponent implements OnInit, OnDestroy {
  isUserMenuOpen = false;
  user: KeycloakUser | null = null;
  userInitials = '';
  unreadCount = 0;
  private subscriptions: Subscription[] = [];
  private unreadInterval: any;

  constructor(
    private authService: KeycloakAuthService,
    private notificationService: NotificationService,
    private router: Router
  ) {}

  ngOnInit(): void {
    // S'abonner aux changements d'utilisateur
    this.subscriptions.push(
      this.authService.currentUser$.subscribe(user => {
        this.user = user;
        if (user) {
          this.userInitials = this.getInitials(user.firstName || '', user.lastName || '');
          this.loadUnreadCount();
        }
      })
    );

    // Fermer le menu utilisateur après navigation
    this.subscriptions.push(
      this.router.events.pipe(
        filter(event => event instanceof NavigationEnd)
      ).subscribe(() => {
        this.closeUserMenu();
      })
    );

    // Charger les notifications non lues toutes les 30 secondes
    this.unreadInterval = setInterval(() => {
      if (this.authService.isAuthenticated()) {
        this.loadUnreadCount();
      }
    }, 30000);
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
    if (this.unreadInterval) {
      clearInterval(this.unreadInterval);
    }
  }

  toggleUserMenu(): void {
    this.isUserMenuOpen = !this.isUserMenuOpen;
  }

  closeUserMenu(): void {
    this.isUserMenuOpen = false;
  }

  logout(): void {
    this.authService.logout();
  }

  goToProfile(): void {
    this.router.navigate(['/profile']);
    this.closeUserMenu();
  }

  goToSettings(): void {
    this.router.navigate(['/settings']);
    this.closeUserMenu();
  }

  goToNotifications(): void {
    this.router.navigate(['/notifications']);
    this.closeUserMenu();
  }

  toggleMobileSidebar(): void {
    // Émettre un événement ou appeler un service pour ouvrir/fermer la sidebar mobile
    // Exemple avec un service:
    // this.sidebarService.toggleMobileSidebar();
    
    // Ou si vous utilisez un @Output:
    // this.toggleSidebar.emit();
    
    console.log('Toggle mobile sidebar');
  }

  private loadUnreadCount(): void {
    this.notificationService.countUnreadNotifications().subscribe({
      next: (count) => this.unreadCount = count,
      error: () => this.unreadCount = 0
    });
  }

  private getInitials(firstName: string, lastName: string): string {
    return `${firstName?.charAt(0) || ''}${lastName?.charAt(0) || ''}`.toUpperCase();
  }
}