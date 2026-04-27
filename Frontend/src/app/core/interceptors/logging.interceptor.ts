import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { tap } from 'rxjs/operators';
import { environment } from '@env/environment';

@Injectable()
export class LoggingInterceptor implements HttpInterceptor {
  intercept(req: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // Ne logger qu'en développement
    if (environment.production) {
      console.log('🚀 Production mode - Logging désactivé');
      return next.handle(req);
    }

    const startTime = Date.now();
    const requestId = Math.random().toString(36).substring(2, 8);
    
    console.group(`%c📡 [${requestId}] ${req.method} ${req.url}`, 'color: #3b82f6; font-weight: bold');
    console.log(`⏱️ Début: ${new Date().toLocaleTimeString()}`);
    console.log('📦 Headers:', req.headers.keys().reduce((acc, key) => {
      acc[key] = req.headers.get(key);
      return acc;
    }, {} as any));
    
    if (req.body && req.method !== 'GET') {
      console.log('📦 Body:', req.body);
    }
    
    if (req.params.keys().length > 0) {
      console.log('📦 Params:', req.params.keys().reduce((acc, key) => {
        acc[key] = req.params.get(key);
        return acc;
      }, {} as any));
    }

    return next.handle(req).pipe(
      tap({
        next: (event: HttpEvent<any>) => {
          if (event instanceof HttpResponse) {
            const duration = Date.now() - startTime;
            const statusColor = event.status === 200 ? '#10b981' : event.status === 401 ? '#f59e0b' : '#ef4444';
            
            console.log(`%c✅ Réponse (${duration}ms) - Status: ${event.status}`, `color: ${statusColor}`);
            
            if (event.body && typeof event.body === 'object') {
              console.log('📦 Response body:', event.body);
              if (event.body.message) {
                console.log(`💬 Message: ${event.body.message}`);
              }
              if (event.body.error) {
                console.error(`❌ Erreur: ${event.body.error}`);
              }
            }
            console.groupEnd();
          }
        },
        error: (error) => {
          const duration = Date.now() - startTime;
          console.log(`%c❌ Erreur (${duration}ms)`, 'color: #ef4444; font-weight: bold');
          console.error('Erreur détaillée:', error);
          if (error.error) {
            console.error('Corps de l\'erreur:', error.error);
          }
          console.groupEnd();
        }
      })
    );
  }
}