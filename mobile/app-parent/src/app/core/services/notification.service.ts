import { Injectable } from '@angular/core';
import { Observable, from, of } from 'rxjs';
import { catchError, map } from 'rxjs/operators';
import { Http } from '@nativescript/core';
import { Notification } from '../models';
import { AuthService } from './auth.service';
import { environment } from '../../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class NotificationService {
  private apiUrl = `${environment.apiUrl}/notifications`;

  constructor(private authService: AuthService) {}

  getNotifications(): Observable<Notification[]> {
    const token = this.authService.getAccessToken();
    
    if (!token) {
      console.error('No auth token available');
      return of([]);
    }

    const promise = Http.request({
      url: `${this.apiUrl}/top10`,
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      const content = response.content.toString();
      return content ? JSON.parse(content) : [];
    }).catch(err => {
      console.error('Error fetching notifications', err);
      return [];
    });

    return from(promise);
  }

  getUnreadCount(): Observable<number> {
    const token = this.authService.getAccessToken();
    
    if (!token) {
      console.error('No auth token available');
      return of(0);
    }

    const promise = Http.request({
      url: `${this.apiUrl}/count/unread`,
      method: 'GET',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      const content = response.content.toString();
      return content ? JSON.parse(content) : 0;
    }).catch(err => {
      console.error('Error fetching unread count', err);
      return 0;
    });

    return from(promise);
  }

  markAsRead(id: string): Observable<void> {
    const token = this.authService.getAccessToken();
    
    const promise = Http.request({
      url: `${this.apiUrl}/${id}/read`,
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      content: '{}'
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      return undefined;
    }).catch(err => {
      console.error(`Error marking notification ${id} as read`, err);
      return undefined;
    });

    return from(promise);
  }

  markAllAsRead(): Observable<number> {
    const token = this.authService.getAccessToken();
    
    const promise = Http.request({
      url: `${this.apiUrl}/read/all`,
      method: 'PATCH',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      },
      content: '{}'
    }).then(response => {
      if (response.statusCode < 200 || response.statusCode >= 300) {
        throw new Error(`HTTP ${response.statusCode}`);
      }
      const content = response.content.toString();
      return content ? JSON.parse(content) : 0;
    }).catch(err => {
      console.error('Error marking all as read', err);
      return 0;
    });

    return from(promise);
  }

  deleteNotification(id: string): Observable<boolean> {
    const token = this.authService.getAccessToken();
    
    const promise = Http.request({
      url: `${this.apiUrl}/${id}`,
      method: 'DELETE',
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    }).then(response => {
      return response.statusCode >= 200 && response.statusCode < 300;
    }).catch(err => {
      console.error(`Error deleting notification ${id}`, err);
      return false;
    });

    return from(promise);
  }
}