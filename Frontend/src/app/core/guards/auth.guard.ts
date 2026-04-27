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
  ) {}

  canActivate(
    route: ActivatedRouteSnapshot,
    state: RouterStateSnapshot
  ): Observable<boolean | UrlTree> | Promise<boolean | UrlTree> | boolean | UrlTree {
    
    const currentUrl = state.url;
    
    // ✅ CRITIQUE: Laisser passer la route /auth/callback sans vérification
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
          console.log(`  📋 Rôles de l'utilisateur: ${user?.roles?.join(', ') || 'aucun'}`);
          
          // Vérifier les rôles requis
          const requiredRoles = route.data['roles'] as string[];
          
          if (requiredRoles && requiredRoles.length > 0) {
            console.log(`  🎯 Rôles requis: ${requiredRoles.join(', ')}`);
            const hasRequiredRole = requiredRoles.some(role => user?.roles?.includes(role));
            console.log(`  ✅ A le rôle requis: ${hasRequiredRole}`);
            
            if (!hasRequiredRole) {
              console.log(`%c❌ AUTH GUARD - Rôle manquant, redirection vers /forbidden`, 'color: #ef4444; font-weight: bold');
              this.router.navigate(['/forbidden']);
              return false;
            }
          }
          
          console.log(`%c✅ AUTH GUARD - Accès autorisé pour ${currentUrl}`, 'color: #10b981; font-weight: bold');
          return true;
        }
        
        // ✅ Non authentifié: sauvegarder l'URL et rediriger vers Keycloak
        console.log(`%c❌ AUTH GUARD - Non authentifié, redirection vers Keycloak`, 'color: #ef4444; font-weight: bold');
        console.log(`  💾 URL sauvegardée pour redirection: ${currentUrl}`);
        
        // Éviter de sauvegarder l'URL callback
        if (currentUrl !== '/auth/callback') {
          localStorage.setItem('redirectUrl', currentUrl);
        }
        
        // ✅ Utiliser redirectToLogin qui ne boucle pas
        this.authService.redirectToLogin();
        return false;
      })
    );
  }
}