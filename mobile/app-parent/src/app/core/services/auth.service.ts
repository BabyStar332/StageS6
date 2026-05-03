import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpParams } from '@angular/common/http';
import { BehaviorSubject, Observable, throwError, of } from 'rxjs';
import { map, catchError, tap, switchMap } from 'rxjs/operators';
import { ApplicationSettings, Http } from '@nativescript/core';
import { User } from '../models';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private readonly TOKEN_KEY = 'auth_token';
  private currentUserSubject = new BehaviorSubject<User | null>(null);
  public currentUser$ = this.currentUserSubject.asObservable();
  
  private accessToken: string | null = null;

  constructor(private http: HttpClient) {
    // Charger le token persisté au démarrage
    this.accessToken = ApplicationSettings.getString(this.TOKEN_KEY, null);
    if (this.accessToken) {
      // Vérifier le token et charger le profil
      this.getUserProfile().subscribe({
        next: (user) => {
          console.log('User profile loaded on startup:', user.username);
          this.currentUserSubject.next(user);
        },
        error: (err) => {
          console.error('Failed to load profile on startup, logging out:', err);
          this.logout(); 
        }
      });
    }
  }

  public get currentUserValue(): User | null {
    return this.currentUserSubject.value;
  }

  public getAccessToken(): string | null {
    return this.accessToken;
  }

  isAuthenticated(): boolean {
    return !!this.accessToken;
  }

  login(username: string, password: string): Observable<any> {
    const url = environment.keycloakUrl;
    console.log('--- STARTING LOGIN WITH CORE HTTP ---');
    
    // Préparation du corps de la requête (Format OAuth2 x-www-form-urlencoded)
    const body = `grant_type=password&client_id=${environment.clientId}&client_secret=${environment.clientSecret}&username=${encodeURIComponent(username)}&password=${encodeURIComponent(password)}`;

    const { from } = require('rxjs');
    
    const promise = Http.request({
      url: url,
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      content: body,
      timeout: 15000
    }).then(response => {
      console.log('Login Status:', response.statusCode);
      const content = response.content.toString();
      
      if (response.statusCode < 200 || response.statusCode >= 300) {
        console.error('Login Error:', response.statusCode, content);
        throw { status: response.statusCode, error: content };
      }
      
      const data = JSON.parse(content);
      if (data.access_token) {
        this.accessToken = data.access_token;
        ApplicationSettings.setString(this.TOKEN_KEY, this.accessToken);
      }
      return data;
    }).catch(err => {
      console.error('Login Fatal Error:', err);
      throw err;
    });

    return from(promise);
  }

  register(userData: any): Observable<any> {
    const url = `${environment.apiUrl}/users`;
    console.log('--- STARTING REGISTER WITH CORE HTTP ---');
    console.log('URL:', url);

    const { from } = require('rxjs');
    
    // On utilise Http.request qui est le moteur le plus bas niveau et stable de NativeScript
    const promise = Http.request({
      url: url,
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      content: JSON.stringify(userData),
      timeout: 15000 // 15 secondes de timeout
    }).then(response => {
      console.log('--- RÉPONSE REÇUE ---');
      console.log('Status Code:', response.statusCode);
      const content = response.content.toString();
      
      if (response.statusCode < 200 || response.statusCode >= 300) {
        console.error('Erreur serveur:', response.statusCode, content);
        throw {
          status: response.statusCode,
          error: { message: content || 'Erreur lors de la création du compte' }
        };
      }
      return content ? JSON.parse(content) : {};
    }).catch(err => {
      console.error('--- ERREUR FATALE HTTP ---');
      console.error(err);
      throw err;
    });

    return from(promise);
  }

  private getUserProfile(): Observable<User> {
    const url = `${environment.apiUrl}/users/me`;
    console.log('--- FETCHING PROFILE WITH CORE HTTP ---');
    
    const { from } = require('rxjs');
    
    const promise = Http.request({
      url: url,
      method: 'GET',
      headers: { 
        'Authorization': `Bearer ${this.accessToken}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      console.log('Profile Status:', response.statusCode);
      const content = response.content.toString();
      
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw { status: response.statusCode, error: content };
      }
      
      return JSON.parse(content) as User;
    }).catch(err => {
      console.error('Profile Fatal Error:', err);
      throw err;
    });

    return from(promise);
  }

  logout(): void {
    this.accessToken = null;
    ApplicationSettings.remove(this.TOKEN_KEY);
    this.currentUserSubject.next(null);
  }

  updateProfile(user: User): void {
    this.currentUserSubject.next(user);
  }
}
