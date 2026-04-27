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
    
    console.log('%c👑 ROLE GUARD - Début vérification', 'color: #f59e0b; font-weight: bold');
    console.log(`  📍 Route demandée: ${state.url}`);
    console.log(`  ⏰ Timestamp: ${new Date().toLocaleTimeString()}`);
    
    return this.authService.currentUser$.pipe(
      take(1),
      map(user => {
        const isAuth = user && this.authService.isAuthenticated();
        const token = this.authService.getAccessToken();
        
        console.log(`  👤 Utilisateur: ${user?.username || 'null'}`);
        console.log(`  🔑 Token présent: ${!!token}`);
        console.log(`  ✅ Authentifié: ${isAuth}`);
        
        if (!isAuth) {
          console.log(`%c❌ ROLE GUARD - Non authentifié, redirection vers login`, 'color: #ef4444; font-weight: bold');
          this.authService.redirectToLogin();
          return false;
        }

        const requiredRoles = route.data['roles'] as string[];
        console.log(`  🎯 Rôles requis: ${requiredRoles?.join(', ') || 'aucun'}`);
        console.log(`  📋 Rôles de l'utilisateur: ${user?.roles?.join(', ') || 'aucun'}`);
        
        if (!requiredRoles || requiredRoles.length === 0) {
          console.log(`%c✅ ROLE GUARD - Aucun rôle requis, accès autorisé`, 'color: #10b981; font-weight: bold');
          return true;
        }

        const hasRole = requiredRoles.some(role => user.roles.includes(role));
        console.log(`  ✅ A le(s) rôle(s) requis: ${hasRole}`);
        
        if (!hasRole) {
          console.log(`%c❌ ROLE GUARD - Rôle manquant, redirection vers /forbidden`, 'color: #ef4444; font-weight: bold');
          console.log(`  ➡️ Redirection vers: /forbidden`);
          this.router.navigate(['/forbidden']);
          return false;
        }
        
        console.log(`%c✅ ROLE GUARD - Accès autorisé pour ${state.url}`, 'color: #10b981; font-weight: bold');
        return true;
      })
    );
  }
}