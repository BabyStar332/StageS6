import { Injectable } from '@angular/core';
import { CanActivate, UrlTree, Router } from '@angular/router';
import { Observable } from 'rxjs';
import { map, take } from 'rxjs/operators';
import { KeycloakAuthService } from '../services/keycloak-auth.service';

@Injectable({
  providedIn: 'root'
})
export class NoAuthGuard implements CanActivate {
  constructor(
    private authService: KeycloakAuthService,
    private router: Router
  ) {}

  canActivate(): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    console.log('%c🚪 NO AUTH GUARD - Début vérification', 'color: #f59e0b; font-weight: bold');
    console.log(`  ⏰ Timestamp: ${new Date().toLocaleTimeString()}`);
    
    return this.authService.currentUser$.pipe(
      take(1),
      map(user => {
        const isAuth = user && this.authService.isAuthenticated();
        const token = this.authService.getAccessToken();
        
        console.log(`  👤 Utilisateur: ${user?.username || 'null'}`);
        console.log(`  🔑 Token présent: ${!!token}`);
        console.log(`  ✅ Authentifié: ${isAuth}`);
        
        // Si déjà authentifié, rediriger vers dashboard
        if (isAuth) {
          console.log(`%c❌ NO AUTH GUARD - Utilisateur déjà authentifié, redirection vers /dashboard`, 'color: #ef4444; font-weight: bold');
          console.log(`  ➡️ Redirection vers: /dashboard`);
          this.router.navigate(['/dashboard']);
          return false;
        }
        
        console.log(`%c✅ NO AUTH GUARD - Non authentifié, accès autorisé à la page de login`, 'color: #10b981; font-weight: bold');
        return true;
      })
    );
  }
}