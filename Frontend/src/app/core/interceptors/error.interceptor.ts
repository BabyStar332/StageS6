import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpErrorResponse } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Router } from '@angular/router';
import { LoadingService } from '../services/loading.service';
import { environment } from '@env/environment';

@Injectable()
export class ErrorInterceptor implements HttpInterceptor {
  constructor(
    private router: Router,
    private loadingService: LoadingService
  ) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log(`⚠️ ErrorInterceptor - ${req.method} ${req.url}`);
    
    return next.handle(req).pipe(
      catchError((error: HttpErrorResponse) => {
        console.log(`❌ Erreur interceptée: ${req.method} ${req.url}`);
        console.log(`   Status: ${error.status}`);
        console.log(`   Message: ${error.message}`);
        
        let errorMessage = 'Une erreur est survenue';
        
        // Gestion des erreurs par status code
        switch (error.status) {
          case 0:
            errorMessage = 'Impossible de se connecter au serveur. Vérifiez votre connexion.';
            console.log(`   → Erreur de connexion (status 0)`);
            break;
          case 400:
            errorMessage = this.extractErrorMessage(error, 'Requête invalide');
            console.log(`   → Requête invalide (400)`);
            break;
          case 401:
            errorMessage = 'Session expirée. Veuillez vous reconnecter.';
            console.log(`   → Non authentifié (401) - Redirection vers /unauthorized`);
            this.router.navigate(['/unauthorized']);
            break;
          case 403:
            errorMessage = 'Accès non autorisé. Vous ne disposez pas des droits nécessaires.';
            console.log(`   → Accès interdit (403) - Redirection vers /forbidden`);
            this.router.navigate(['/forbidden']);
            break;
          case 404:
            errorMessage = this.extractErrorMessage(error, 'Ressource non trouvée');
            console.log(`   → Ressource non trouvée (404)`);
            break;
          case 409:
            errorMessage = this.extractErrorMessage(error, 'Conflit avec les données existantes');
            console.log(`   → Conflit (409)`);
            break;
          case 422:
            errorMessage = this.extractErrorMessage(error, 'Données invalides');
            console.log(`   → Données invalides (422)`);
            break;
          case 500:
            errorMessage = 'Erreur interne du serveur. Veuillez réessayer plus tard.';
            console.log(`   → Erreur serveur (500)`);
            break;
          case 503:
            errorMessage = 'Service indisponible. Veuillez réessayer plus tard.';
            console.log(`   → Service indisponible (503)`);
            break;
          default:
            errorMessage = this.extractErrorMessage(error, `Erreur ${error.status}`);
            console.log(`   → Erreur non gérée: ${error.status}`);
        }

        // Afficher l'erreur
        console.log(`📢 Message affiché à l'utilisateur: ${errorMessage}`);
        this.loadingService.error(errorMessage);
        
        // Logger l'erreur en développement
        if (!environment.production) {
          console.error('📋 Détails complets de l\'erreur API:', {
            status: error.status,
            message: error.message,
            error: error.error,
            url: req.url,
            headers: req.headers.keys()
          });
        } else {
          console.log(`⚠️ Erreur ${error.status} sur ${req.url}`);
        }

        return throwError(() => new Error(errorMessage));
      })
    );
  }

  private extractErrorMessage(error: HttpErrorResponse, defaultMessage: string): string {
    if (error.error?.message) {
      console.log(`   → Message extrait: "${error.error.message}"`);
      return error.error.message;
    }
    if (error.error?.error) {
      console.log(`   → Message extrait (error field): "${error.error.error}"`);
      return error.error.error;
    }
    if (typeof error.error === 'string') {
      console.log(`   → Message extrait (string): "${error.error}"`);
      return error.error;
    }
    console.log(`   → Message par défaut: "${defaultMessage}"`);
    return defaultMessage;
  }
}