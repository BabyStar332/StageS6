import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable, BehaviorSubject, of, throwError } from 'rxjs';
import { map, tap, catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { environment } from '@env/environment';

export interface KeycloakUser {
  id: string;
  username: string;
  email: string;
  firstName?: string;
  lastName?: string;
  roles: string[];
  nni?: string;
  accessToken: string;
  refreshToken?: string;
}

export interface KeycloakLoginResponse {
  access_token: string;
  refresh_token: string;
  expires_in: number;
  refresh_expires_in: number;
  token_type: string;
  session_state: string;
  scope: string;
}

@Injectable({
  providedIn: 'root'
})
export class KeycloakAuthService {
  private currentUserSubject = new BehaviorSubject<KeycloakUser | null>(null);
  currentUser$ = this.currentUserSubject.asObservable();
  
  private readonly TOKEN_KEY = 'kt_access_token';
  private readonly REFRESH_TOKEN_KEY = 'kt_refresh_token';
  
  private refreshTokenTimeout?: any;
  private isRefreshing = false;

  // ✅ Raccourcis vers la config Keycloak
  private readonly keycloakConfig = environment.keycloak;

  constructor(
    private http: HttpClient,
    private router: Router
  ) {
    console.log('🔐 KeycloakAuthService initialisé');
    console.log('   Keycloak URL:', this.keycloakConfig.url);
    console.log('   Realm:', this.keycloakConfig.realm);
    console.log('   Client ID:', this.keycloakConfig.clientId);
    this.loadStoredUser();
  }

  private getConfig() {
    return {
      url: this.keycloakConfig.url,
      realm: this.keycloakConfig.realm,
      clientId: this.keycloakConfig.clientId,
      redirectUri: this.keycloakConfig.redirectUri
    };
  }

  getLoginUrl(): string {
    const c = this.getConfig();
    const params = new URLSearchParams({
      client_id: c.clientId,
      redirect_uri: c.redirectUri,
      response_type: 'code',
      scope: 'openid profile email'
    });
    return `${c.url}/realms/${c.realm}/protocol/openid-connect/auth?${params}`;
  }

  redirectToLogin(): void {
    const currentUrl = this.router.url;
    
    // ✅ Évite la boucle
    if (currentUrl === '/auth/callback') {
      console.log('🔐 Déjà sur /auth/callback, pas de redirection');
      return;
    }
    
    console.log('🔐 Redirection vers Keycloak login');
    localStorage.setItem('redirectUrl', currentUrl);
    window.location.href = this.getLoginUrl();
  }

  exchangeCodeForToken(code: string): Observable<KeycloakUser> {
    console.log('🔐 Échange du code contre un token...');
    
    const c = this.getConfig();
    const body = new URLSearchParams({
      client_id: c.clientId,
      grant_type: 'authorization_code',
      code: code,
      redirect_uri: c.redirectUri
    });

    return this.http.post<KeycloakLoginResponse>(
      `${c.url}/realms/${c.realm}/protocol/openid-connect/token`,
      body.toString(),
      { headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }) }
    ).pipe(
      tap(res => {
        console.log('🔐 Token reçu avec succès');
        this.handleAuthResponse(res);
      }),
      map(res => this.createUserFromToken(res.access_token, res.refresh_token)),
      tap(user => {
        console.log(`🔐 Utilisateur créé: ${user.username}`);
        this.currentUserSubject.next(user);
      }),
      catchError(error => {
        console.error('❌ Erreur échange code/token:', error);
        return throwError(() => error);
      })
    );
  }

  loginWithPassword(username: string, password: string): Observable<KeycloakUser> {
    console.log('🔐 Tentative de login avec mot de passe');
    
    const c = this.getConfig();
    const body = new URLSearchParams({
      client_id: c.clientId,
      grant_type: 'password',
      username: username,
      password: password
    });

    return this.http.post<KeycloakLoginResponse>(
      `${c.url}/realms/${c.realm}/protocol/openid-connect/token`,
      body.toString(),
      { headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }) }
    ).pipe(
      tap(res => this.handleAuthResponse(res)),
      map(res => this.createUserFromToken(res.access_token, res.refresh_token)),
      tap(user => {
        console.log(`🔐 Utilisateur connecté: ${user.username}`);
        this.currentUserSubject.next(user);
      }),
      catchError(this.handleError)
    );
  }

  refreshToken(): Observable<KeycloakUser | null> {
    if (this.isRefreshing) {
      console.log('🔐 Refresh déjà en cours, attente...');
      return of(null);
    }
    
    this.isRefreshing = true;
    
    const refreshToken = localStorage.getItem(this.REFRESH_TOKEN_KEY);
    if (!refreshToken) {
      console.log('❌ Pas de refresh token');
      this.isRefreshing = false;
      return of(null);
    }

    const c = this.getConfig();
    const body = new URLSearchParams({
      client_id: c.clientId,
      grant_type: 'refresh_token',
      refresh_token: refreshToken
    });

    return this.http.post<KeycloakLoginResponse>(
      `${c.url}/realms/${c.realm}/protocol/openid-connect/token`,
      body.toString(),
      { headers: new HttpHeaders({ 'Content-Type': 'application/x-www-form-urlencoded' }) }
    ).pipe(
      tap(res => {
        console.log('🔐 Token rafraîchi avec succès');
        this.handleAuthResponse(res);
        this.isRefreshing = false;
      }),
      map(res => this.createUserFromToken(res.access_token, res.refresh_token)),
      tap(user => {
        console.log(`🔐 Utilisateur mis à jour après refresh`);
        this.currentUserSubject.next(user);
      }),
      catchError(error => {
        console.error('❌ Échec du refresh token:', error);
        this.isRefreshing = false;
        this.logout();
        return of(null);
      })
    );
  }

  logout(): void {
    console.log('🔐 Déconnexion');
    this.clearAuthData();
    this.currentUserSubject.next(null);
    
    if (this.refreshTokenTimeout) {
      clearTimeout(this.refreshTokenTimeout);
    }

    const c = this.getConfig();
    const logoutUrl = `${c.url}/realms/${c.realm}/protocol/openid-connect/logout?redirect_uri=${window.location.origin}`;
    window.location.href = logoutUrl;
  }

  isAuthenticated(): boolean {
    const token = this.getAccessToken();
    if (!token) {
      return false;
    }

    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      const isValid = payload.exp * 1000 > Date.now();
      
      if (!isValid) {
        console.log('🔐 Token expiré');
        this.refreshToken().subscribe();
      }
      
      return isValid;
    } catch (error) {
      return false;
    }
  }

  getAccessToken(): string | null {
    return localStorage.getItem(this.TOKEN_KEY);
  }

  getCurrentUser(): KeycloakUser | null {
    return this.currentUserSubject.value;
  }

  getCurrentUserNni(): string | null {
    return this.currentUserSubject.value?.nni || null;
  }

  hasRole(role: string): boolean {
    return this.getCurrentUser()?.roles?.includes(role) || false;
  }

  isAdmin(): boolean {
    return this.hasRole('ADMIN');
  }

  isParent(): boolean {
    return this.hasRole('PARENT');
  }

  isChild(): boolean {
    return this.hasRole('CHILD');
  }

  handleAuthCallback(code: string): Observable<boolean> {
    console.log('🔐 Traitement du callback auth');
    return this.exchangeCodeForToken(code).pipe(
      map(user => {
        console.log('✅ Authentification réussie');
        window.history.replaceState({}, document.title, window.location.pathname);
        return true;
      }),
      catchError(error => {
        console.error('❌ Échec du callback:', error);
        return of(false);
      })
    );
  }

  private handleAuthResponse(response: KeycloakLoginResponse): void {
    console.log('🔐 Sauvegarde des tokens');
    localStorage.setItem(this.TOKEN_KEY, response.access_token);
    localStorage.setItem(this.REFRESH_TOKEN_KEY, response.refresh_token);
    this.scheduleTokenRefresh(response.expires_in);
  }

  private scheduleTokenRefresh(expiresIn: number): void {
    if (this.refreshTokenTimeout) {
      clearTimeout(this.refreshTokenTimeout);
    }
    
    const timeout = Math.max((expiresIn - 60) * 1000, 10000);
    console.log(`🔐 Rafraîchissement programmé dans ${Math.round(timeout / 1000)} secondes`);
    
    this.refreshTokenTimeout = setTimeout(() => {
      this.refreshToken().subscribe();
    }, timeout);
  }

  private createUserFromToken(token: string, refreshToken?: string): KeycloakUser {
    const payload = JSON.parse(atob(token.split('.')[1]));
    
    return {
      id: payload.sub,
      username: payload.preferred_username || payload.email,
      email: payload.email,
      firstName: payload.given_name,
      lastName: payload.family_name,
      roles: payload.realm_access?.roles || [],
      nni: payload.NNI || payload.nni,
      accessToken: token,
      refreshToken: refreshToken
    };
  }

  private loadStoredUser(): void {
    const token = this.getAccessToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1]));
        const isValid = payload.exp * 1000 > Date.now();
        
        if (isValid) {
          const user = this.createUserFromToken(token);
          this.currentUserSubject.next(user);
          
          const expiresIn = payload.exp - Math.floor(Date.now() / 1000);
          if (expiresIn > 0) {
            this.scheduleTokenRefresh(expiresIn);
          }
        } else {
          this.refreshToken().subscribe();
        }
      } catch (e) {
        this.clearAuthData();
      }
    }
  }

  private clearAuthData(): void {
    localStorage.removeItem(this.TOKEN_KEY);
    localStorage.removeItem(this.REFRESH_TOKEN_KEY);
  }

  private handleError(error: any): Observable<never> {
    let errorMessage = 'Une erreur est survenue';
    
    if (error.error?.error_description) {
      errorMessage = error.error.error_description;
    } else if (error.status === 401) {
      errorMessage = 'Email ou mot de passe incorrect';
    } else if (error.status === 0) {
      errorMessage = 'Impossible de contacter Keycloak';
    }
    
    return throwError(() => new Error(errorMessage));
  }
}