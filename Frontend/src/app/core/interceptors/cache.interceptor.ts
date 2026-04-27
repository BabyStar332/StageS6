import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { tap } from 'rxjs/operators';
import { CacheService } from '../services/cache.service';

@Injectable()
export class CacheInterceptor implements HttpInterceptor {
  // Méthodes HTTP à mettre en cache
  private readonly CACHEABLE_METHODS = ['GET'];
  
  // URLs à ne pas mettre en cache
  private readonly EXCLUDED_URLS = ['/token', '/logout', '/me/change-password'];

  constructor(private cacheService: CacheService) {}

  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    console.log(`💾 CacheInterceptor - ${req.method} ${req.url}`);
    
    // Vérifier si la requête doit être mise en cache
    if (!this.isCacheable(req)) {
      console.log(`  ⏭️ Requête non cachable (${req.method})`);
      return next.handle(req);
    }

    const cacheKey = this.getCacheKey(req);
    const cachedResponse = this.cacheService.get<HttpResponse<any>>(cacheKey);

    if (cachedResponse) {
      console.log(`  ✅ Réponse SERVie depuis le cache pour: ${cacheKey}`);
      console.log(`     Status: ${cachedResponse.status}`);
      return of(new HttpResponse({
        body: cachedResponse.body,
        status: cachedResponse.status,
        statusText: cachedResponse.statusText,
        headers: cachedResponse.headers,
        url: cachedResponse.url || undefined
      }));
    }

    console.log(`  ⏳ Requête envoyée au serveur: ${cacheKey}`);
    return next.handle(req).pipe(
      tap(event => {
        if (event instanceof HttpResponse) {
          console.log(`  💾 Réponse mise en cache: ${cacheKey} (${event.status})`);
          this.cacheService.set(cacheKey, event);
        }
      })
    );
  }

  private isCacheable(req: HttpRequest<any>): boolean {
    // Vérifier méthode
    if (!this.CACHEABLE_METHODS.includes(req.method)) {
      console.log(`  ❌ Méthode non cachable: ${req.method}`);
      return false;
    }

    // Vérifier exclusion
    if (this.EXCLUDED_URLS.some(url => req.url.includes(url))) {
      console.log(`  ❌ URL exclue du cache: ${req.url}`);
      return false;
    }

    // Ne pas mettre en cache si paramètre no-cache
    if (req.params.has('_no_cache')) {
      console.log(`  ❌ Paramètre no-cache présent pour: ${req.url}`);
      return false;
    }

    console.log(`  ✅ Requête cachable (GET)`);
    return true;
  }

  private getCacheKey(req: HttpRequest<any>): string {
    const key = `${req.method}_${req.urlWithParams}`;
    console.log(`  🔑 Cache key: ${key.substring(0, 80)}...`);
    return key;
  }
}