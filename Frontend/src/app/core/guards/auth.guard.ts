import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take, tap } from 'rxjs/operators';
import { KeycloakAuthService } from '../services/keycloak-auth.service';

@Injectable({
  providedIn: 'root'
})
export class AuthGuard implements CanActivate {
  constructor(
    private authService: KeycloakAuthService,
    private router: Router
  ) { }

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {

    const currentUrl = state.url;

    if (currentUrl === '/auth/callback') {
      console.log('🛡️ AUTH GUARD - Route callback autorisée sans vérification');
      return true;
    }

    console.log('%c🛡️ AUTH GUARD - Début vérification', 'color: #8b5cf6; font-weight: bold');
    console.log(`  📍 Route demandée: ${currentUrl}`);

    return this.authService.currentUser$.pipe(
      take(1),
      map(user => {
        const isAuth = user && this.authService.isAuthenticated();
        const token = this.authService.getAccessToken();

        console.log(`  👤 Utilisateur: ${user?.username || 'null'}`);
        console.log(`  🔑 Token présent: ${!!token}`);
        console.log(`  ✅ Authentifié: ${isAuth}`);

        if (isAuth) {
          const requiredRoles = route.data['roles'] as string[];

          if (requiredRoles && requiredRoles.length > 0) {
            const hasRequiredRole = requiredRoles.some(role => user?.roles?.includes(role));

            if (!hasRequiredRole) {
              this.router.navigate(['/forbidden']);
              return false;
            }
          }
          return true;
        }

        if (currentUrl !== '/auth/callback') {
          localStorage.setItem('redirectUrl', currentUrl);
        }

        this.authService.redirectToLogin();
        return false;
      })
    );
  }
}