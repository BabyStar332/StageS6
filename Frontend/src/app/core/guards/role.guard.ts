import { Injectable } from '@angular/core';
import { CanActivate, ActivatedRouteSnapshot, RouterStateSnapshot, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { KeycloakAuthService } from '../services/keycloak-auth.service';

@Injectable({
  providedIn: 'root'
})
export class RoleGuard implements CanActivate {
  constructor(
    private authService: KeycloakAuthService,
    private router: Router
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    return this.authService.currentUser$.pipe(
      take(1),
      map(user => {
        const isAuth = user && this.authService.isAuthenticated();
        const token = this.authService.getAccessToken();
        
        console.log(`  👤 Utilisateur: ${user?.username || 'null'}`);
        console.log(`  🔑 Token présent: ${!!token}`);
        console.log(`  ✅ Authentifié: ${isAuth}`);
        
        if (!isAuth) {
          this.authService.redirectToLogin();
          return false;
        }

        const requiredRoles = route.data['roles'] as string[];
        
        if (!requiredRoles || requiredRoles.length === 0) {
          return true;
        }

        const hasRole = requiredRoles.some(role => user.roles.includes(role));
        
        if (!hasRole) {
          this.router.navigate(['/forbidden']);
          return false;
        }
        
        return true;
      })
    );
  }
}