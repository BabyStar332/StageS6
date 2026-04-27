import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { finalize } from 'rxjs/operators';
import { LoadingService } from '../services/loading.service';

@Injectable()
export class LoadingInterceptor implements HttpInterceptor {
  private activeRequests = 0;
  private readonly EXCLUDED_URLS = ['/health', '/actuator', '/metrics', '/token'];

  constructor(private loadingService: LoadingService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Ignorer certaines requêtes
    if (this.shouldExclude(req.url)) {
      console.log(`⏭️ LoadingInterceptor - Requête ignorée: ${req.method} ${req.url}`);
      return next.handle(req);
    }

    this.activeRequests++;
    const requestId = `http_${req.method}_${this.getUrlKey(req.url)}`;
    
    console.log(`🔄 LoadingInterceptor - Début ${req.method} ${req.url}`);
    console.log(`   Requêtes actives: ${this.activeRequests}`);
    console.log(`   ID: ${requestId}`);
    
    this.loadingService.start(requestId);

    return next.handle(req).pipe(
      finalize(() => {
        this.activeRequests--;
        console.log(`✅ LoadingInterceptor - Fin ${req.method} ${req.url}`);
        console.log(`   Requêtes actives restantes: ${this.activeRequests}`);
        this.loadingService.stop(requestId);
      })
    );
  }

  private shouldExclude(url: string): boolean {
    const excluded = this.EXCLUDED_URLS.some(excluded => url.includes(excluded));
    if (excluded) {
      console.log(`   ⚠️ URL exclue (pattern match)`);
    }
    return excluded;
  }

  private getUrlKey(url: string): string {
    // Nettoyer l'URL pour l'utiliser comme clé
    const cleanUrl = url.replace(/[^a-zA-Z0-9]/g, '_').substring(0, 50);
    console.log(`   🔑 URL key: ${cleanUrl}`);
    return cleanUrl;
  }
}