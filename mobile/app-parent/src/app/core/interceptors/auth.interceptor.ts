import { Injectable } from '@angular/core';
import { HttpInterceptor, HttpRequest, HttpHandler, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';
import { ApplicationSettings } from '@nativescript/core';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor() {}

  intercept(request: HttpRequest<any>, next: HttpHandler): Observable<HttpEvent<any>> {
    // 1. Ne rien faire pour les appels d'authentification (Keycloak)
    if (request.url.includes('/protocol/openid-connect/token')) {
      return next.handle(request);
    }

    // 2. Ne rien faire pour l'inscription (POST /users)
    if (request.url.endsWith('/users') && request.method === 'POST') {
      return next.handle(request);
    }

    const token = ApplicationSettings.getString('auth_token', null);

    if (token) {
      const clonedRequest = request.clone({
        setHeaders: {
          Authorization: `Bearer ${token}`
        }
      });
      return next.handle(clonedRequest);
    }

    return next.handle(request);
  }
}
