import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError, BehaviorSubject } from 'rxjs';
import { catchError, filter, take, switchMap } from 'rxjs/operators';
import { KeycloakAuthService } from '../services/keycloak-auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  private isRefreshing = false;
  private refreshTokenSubject = new BehaviorSubject<string | null>(null);

  constructor(private authService: KeycloakAuthService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Ne pas ajouter le token pour les requêtes vers Keycloak
    if (req.url.includes('/protocol/openid-connect/token') || 
        req.url.includes('/protocol/openid-connect/logout')) {
      console.log('🔑 AuthInterceptor - Requête Keycloak (sans token):', req.method, req.url);
      return next.handle(req);
    }

    const token = this.authService.getAccessToken();
    let authReq = req;
    
    console.log(`🔑 AuthInterceptor - ${req.method} ${req.url}`);
    console.log('  Token présent:', !!token);
    
    if (token) {
      authReq = this.addTokenToRequest(req, token);
      console.log('  ✅ Token ajouté au header Authorization');
    } else {
      console.log('  ⚠️ Pas de token, requête sans authentification');
    }

    return next.handle(authReq).pipe(
      catchError(error => {
        if (error instanceof HttpErrorResponse && error.status === 401) {
          console.log(`🔑 AuthInterceptor - 401 Non autorisé pour ${req.url}`);
          return this.handle401Error(authReq, next);
        }
        console.log(`🔑 AuthInterceptor - Erreur ${error.status} pour ${req.url}`);
        return throwError(() => error);
      })
    );
  }

  private addTokenToRequest(request: HttpRequest<any>, token: string): HttpRequest<any> {
    console.log('  📝 Ajout du token à la requête');
    return request.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    });
  }

  private handle401Error(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log('🔄 AuthInterceptor - Tentative de rafraîchissement du token');
    
    if (!this.isRefreshing) {
      console.log('  📌 Début du rafraîchissement');
      this.isRefreshing = true;
      this.refreshTokenSubject.next(null);

      return this.authService.refreshToken().pipe(
        switchMap(user => {
          this.isRefreshing = false;
          if (user) {
            console.log('  ✅ Token rafraîchi avec succès');
            this.refreshTokenSubject.next(user.accessToken);
            return next.handle(this.addTokenToRequest(request, user.accessToken));
          }
          console.log('  ❌ Échec du rafraîchissement, logout');
          this.authService.logout();
          return throwError(() => new Error('Session expirée'));
        }),
        catchError(error => {
          console.log('  ❌ Erreur lors du rafraîchissement:', error);
          this.isRefreshing = false;
          this.authService.logout();
          return throwError(() => error);
        })
      );
    } else {
      console.log('  ⏳ Rafraîchissement en cours, attente...');
      return this.refreshTokenSubject.pipe(
        filter(token => token !== null),
        take(1),
        switchMap(token => {
          console.log('  ✅ Token reçu, reprise de la requête');
          return next.handle(this.addTokenToRequest(request, token!));
        })
      );
    }
  }
}