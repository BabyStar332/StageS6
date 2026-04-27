import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { Subscription } from 'rxjs';

@Component({
  selector: 'app-auth-callback',
  template: `
    <div class="callback-container">
      <div class="loading-spinner">
        <div class="spinner"></div>
        <p>{{ message }}</p>
        <p class="debug" *ngIf="debugMessage">{{ debugMessage }}</p>
      </div>
    </div>
  `,
  styles: [`
    .callback-container {
      display: flex;
      justify-content: center;
      align-items: center;
      height: 100vh;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
    }
    .loading-spinner {
      text-align: center;
      color: white;
    }
    .spinner {
      width: 50px;
      height: 50px;
      border: 3px solid rgba(255,255,255,0.3);
      border-top-color: white;
      border-radius: 50%;
      animation: spin 1s linear infinite;
      margin: 0 auto 20px;
    }
    .debug {
      margin-top: 20px;
      font-size: 12px;
      opacity: 0.8;
    }
    @keyframes spin {
      to { transform: rotate(360deg); }
    }
    p {
      font-size: 16px;
      margin: 0;
    }
  `]
})
export class AuthCallbackComponent implements OnInit, OnDestroy {
  message = 'Authentification en cours...';
  debugMessage = '';
  private subscription?: Subscription;
  private processed = false; // ✅ Évite les traitements multiples

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private authService: KeycloakAuthService
  ) {}

  ngOnInit(): void {
    console.log('🔐 AuthCallbackComponent - ngOnInit');
    
    // ✅ Évite le traitement multiple (important pour Angular)
    if (this.processed) {
      console.log('⚠️ Callback déjà traité, ignore');
      return;
    }
    this.processed = true;

    // ✅ Nettoie l'URL immédiatement pour éviter les rechargements
    this.cleanUrl();

    const code = this.route.snapshot.queryParamMap.get('code');
    const error = this.route.snapshot.queryParamMap.get('error');
    const sessionState = this.route.snapshot.queryParamMap.get('session_state');
    
    console.log('Code présent:', !!code);
    console.log('Session state:', sessionState);
    console.log('Error:', error);
    
    this.debugMessage = `Code: ${code ? 'présent' : 'absent'}`;

    // ✅ Vérifie si déjà authentifié
    if (this.authService.isAuthenticated()) {
      console.log('✅ Déjà authentifié, redirection directe');
      this.redirectToDashboard();
      return;
    }

    if (error) {
      console.error('❌ Keycloak error:', error);
      this.message = `Erreur d'authentification`;
      this.debugMessage = error;
      setTimeout(() => this.redirectToLogin(), 2000);
      return;
    }

    if (code) {
      this.message = 'Échange du code en cours...';
      this.debugMessage = 'Appel Keycloak...';
      console.log('🔐 Échange du code contre token');
      
      this.subscription = this.authService.exchangeCodeForToken(code).subscribe({
        next: (user) => {
          console.log('✅ Authentification réussie');
          console.log('Utilisateur:', user?.username);
          this.message = 'Authentification réussie !';
          this.debugMessage = `Bienvenue ${user?.username}`;
          
          // ✅ Petit délai pour l'UX puis redirection
          setTimeout(() => this.redirectToDashboard(), 500);
        },
        error: (err) => {
          console.error('❌ Erreur authentification:', err);
          this.message = 'Erreur d\'authentification';
          this.debugMessage = err.message || 'Erreur inconnue';
          setTimeout(() => this.redirectToLogin(), 2000);
        }
      });
    } else {
      console.log('❌ Aucun code dans l\'URL');
      this.message = 'Paramètre manquant';
      this.debugMessage = 'Aucun code d\'authentification trouvé';
      setTimeout(() => this.redirectToLogin(), 2000);
    }
  }

  ngOnDestroy(): void {
    if (this.subscription) {
      this.subscription.unsubscribe();
    }
  }

  private cleanUrl(): void {
    // ✅ Nettoie l'URL en supprimant les paramètres Keycloak
    const url = window.location.origin + window.location.pathname;
    window.history.replaceState({}, document.title, url);
    console.log('🔐 URL nettoyée:', url);
  }

  private redirectToDashboard(): void {
    const redirectUrl = localStorage.getItem('redirectUrl') || '/dashboard';
    localStorage.removeItem('redirectUrl');
    console.log('🔐 Redirection vers:', redirectUrl);
    this.router.navigate([redirectUrl]);
  }

  private redirectToLogin(): void {
    console.log('🔐 Redirection vers login via Keycloak');
    this.authService.redirectToLogin();
  }
}