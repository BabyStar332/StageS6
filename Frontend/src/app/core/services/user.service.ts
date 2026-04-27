import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '@env/environment';
import {
  User,
  UserSimple,
  CreateUserRequest,
  UpdateUserRequest,
  NniResponse,
  NniStatistics,
  NniValidationResponse,
  ChangePasswordRequest,
  ResetPasswordRequest
} from '@app/core/models/user.model';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = `${environment.apiUrl}/users`;

  constructor(private http: HttpClient) {}

  // ========== Utilisateur courant ==========

  getCurrentUser(): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/me`);
  }

  getTokenInfo(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/me/token-info`);
  }

  changeOwnPassword(currentPassword: string, newPassword: string): Observable<{ message: string }> {
    const params = new HttpParams()
      .set('currentPassword', currentPassword)
      .set('newPassword', newPassword);
    return this.http.put<{ message: string }>(`${this.apiUrl}/me/change-password`, null, { params });
  }

  // ========== Gestion du NNI (utilisateur courant) ==========

  getCurrentUserNni(): Observable<NniResponse> {
    return this.http.get<NniResponse>(`${this.apiUrl}/me/nni`);
  }

  updateCurrentUserNni(nni: string): Observable<{ message: string; nni: string }> {
    return this.http.put<{ message: string; nni: string }>(`${this.apiUrl}/me/nni`, { nni });
  }

  deleteCurrentUserNni(): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/me/nni`);
  }

  // ========== CRUD utilisateurs (admin) ==========

  getAllUsers(search?: string, first?: number, max?: number, nni?: string): Observable<User[]> {
    let params = new HttpParams();
    if (search) params = params.set('search', search);
    if (first !== undefined) params = params.set('first', first);
    if (max !== undefined) params = params.set('max', max);
    if (nni) params = params.set('nni', nni);
    return this.http.get<User[]>(this.apiUrl, { params });
  }

  getUserById(userId: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/${userId}`);
  }

  getUserByUsername(username: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/username/${username}`);
  }

  getUserByEmail(email: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/email/${email}`);
  }

  getUserByNni(nni: string): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/by-nni/${nni}`);
  }

  createUser(user: CreateUserRequest): Observable<User> {
    return this.http.post<User>(this.apiUrl, user);
  }

  updateUser(userId: string, user: UpdateUserRequest): Observable<User> {
    return this.http.put<User>(`${this.apiUrl}/${userId}`, user);
  }

  deleteUser(userId: string): Observable<void> {
    return this.http.delete<void>(`${this.apiUrl}/${userId}`);
  }

  // ========== Gestion du NNI (admin) ==========

  getUserNni(userId: string): Observable<{ userId: string; username: string; nni: string }> {
    return this.http.get<{ userId: string; username: string; nni: string }>(`${this.apiUrl}/${userId}/nni`);
  }

  updateUserNni(userId: string, nni: string): Observable<{ message: string; nni: string }> {
    return this.http.put<{ message: string; nni: string }>(`${this.apiUrl}/${userId}/nni`, { nni });
  }

  deleteUserNni(userId: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${userId}/nni`);
  }

  searchUsersByNni(pattern: string): Observable<User[]> {
    const params = new HttpParams().set('pattern', pattern);
    return this.http.get<User[]>(`${this.apiUrl}/search-by-nni`, { params });
  }

  // ========== Gestion des rôles ==========

  getUserRoles(userId: string): Observable<string[]> {
    return this.http.get<string[]>(`${this.apiUrl}/${userId}/roles`);
  }

  addUserRole(userId: string, role: string): Observable<{ message: string }> {
    return this.http.post<{ message: string }>(`${this.apiUrl}/${userId}/roles/${role}`, null);
  }

  removeUserRole(userId: string, role: string): Observable<{ message: string }> {
    return this.http.delete<{ message: string }>(`${this.apiUrl}/${userId}/roles/${role}`);
  }

  // ========== Gestion des mots de passe (admin) ==========

  resetPassword(userId: string, newPassword: string, temporary: boolean = true): Observable<{ message: string; temporary: string }> {
    const params = new HttpParams().set('newPassword', newPassword).set('temporary', temporary);
    return this.http.put<{ message: string; temporary: string }>(`${this.apiUrl}/${userId}/reset-password`, null, { params });
  }

  // ========== Récupération par rôle ==========

  getUsersByRole(role: string): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/role/${role}`);
  }

  // ========== Statistiques ==========

  getUserCount(): Observable<{ total: number }> {
    return this.http.get<{ total: number }>(`${this.apiUrl}/stats/count`);
  }

  getRoleStatistics(): Observable<{ admin: number; parent: number; child: number }> {
    return this.http.get<{ admin: number; parent: number; child: number }>(`${this.apiUrl}/stats/roles`);
  }

  getNniStatistics(): Observable<NniStatistics> {
    return this.http.get<NniStatistics>(`${this.apiUrl}/stats/nni`);
  }

  validateNni(nni: string): Observable<NniValidationResponse> {
    const params = new HttpParams().set('nni', nni);
    return this.http.get<NniValidationResponse>(`${this.apiUrl}/stats/nni/validate`, { params });
  }
}