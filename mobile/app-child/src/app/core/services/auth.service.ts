import { Injectable } from '@angular/core';
import { Http } from '@nativescript/core';
import * as appSettings from '@nativescript/core/application-settings';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  private keycloakUrl = 'http://192.168.188.57:8081';
  private realm = 'master';
  private clientId = 'family-tracker-app';
  private clientSecret = 'cW9EYoWO4fMXqIi5ITNFXOsgoATVgHYE';

  async login(username: string, password: string): Promise<string> {
    try {
      const tokenUrl = `${this.keycloakUrl}/realms/${this.realm}/protocol/openid-connect/token`;
      
      console.log('🔄 Connexion à Keycloak...');
      console.log(`URL: ${tokenUrl}`);
      console.log(`Username: ${username}`);
      
      // Construction des paramètres
      const params = new URLSearchParams();
      params.append('grant_type', 'password');
      params.append('client_id', this.clientId);
      params.append('client_secret', this.clientSecret);
      params.append('username', username);
      params.append('password', password);
      
      const bodyString = params.toString();
      console.log('Body:', bodyString);
      
      // Requête HTTP vers Keycloak
      const response = await Http.request({
        url: tokenUrl,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        content: bodyString,
        timeout: 30000
      });
      
      console.log(`Response status: ${response.statusCode}`);
      
      if (response.statusCode === 200) {
        const data = JSON.parse(response.content.toString());
        
        // Stocker les tokens
        appSettings.setString('access_token', data.access_token);
        appSettings.setString('refresh_token', data.refresh_token);
        appSettings.setNumber('token_expiry', Date.now() + (data.expires_in * 1000));
        
        console.log('✅ Token JWT récupéré avec succès');
        console.log(`   Expire dans: ${data.expires_in} secondes`);
        
        return data.access_token;
      } else {
        console.error(`❌ Erreur HTTP: ${response.statusCode}`);
        console.error(`   Response: ${response.content}`);
        throw new Error(`Login failed: ${response.statusCode}`);
      }
    } catch (error) {
      console.error('❌ Erreur login Keycloak:', error);
      throw error;
    }
  }

  async refreshToken(): Promise<string> {
    try {
      const refreshToken = appSettings.getString('refresh_token', '');
      if (!refreshToken) {
        throw new Error('No refresh token available');
      }
      
      const tokenUrl = `${this.keycloakUrl}/realms/${this.realm}/protocol/openid-connect/token`;
      
      const params = new URLSearchParams();
      params.append('grant_type', 'refresh_token');
      params.append('client_id', this.clientId);
      params.append('client_secret', this.clientSecret);
      params.append('refresh_token', refreshToken);
      
      const response = await Http.request({
        url: tokenUrl,
        method: 'POST',
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded'
        },
        content: params.toString(),
        timeout: 30000
      });
      
      if (response.statusCode === 200) {
        const data = JSON.parse(response.content.toString());
        
        appSettings.setString('access_token', data.access_token);
        appSettings.setString('refresh_token', data.refresh_token);
        appSettings.setNumber('token_expiry', Date.now() + (data.expires_in * 1000));
        
        console.log('✅ Token rafraîchi avec succès');
        return data.access_token;
      } else {
        throw new Error(`Refresh token failed: ${response.statusCode}`);
      }
    } catch (error) {
      console.error('❌ Erreur refresh token:', error);
      throw error;
    }
  }

  async getValidToken(): Promise<string> {
    let token = appSettings.getString('access_token', '');
    let expiry = appSettings.getNumber('token_expiry', 0);
    
    if (!token || Date.now() >= expiry) {
      console.log('Token expiré ou inexistant, tentative de refresh...');
      try {
        token = await this.refreshToken();
      } catch (error) {
        console.error('Impossible de rafraîchir le token');
        throw error;
      }
    }
    
    return token;
  }

  async getHeaders(): Promise<{ 'Content-Type': string; 'Accept': string; 'Authorization': string }> {
    const token = await this.getValidToken();
    return {
      'Content-Type': 'application/json',
      'Accept': 'application/json',
      'Authorization': `Bearer ${token}`
    };
  }

  logout(): void {
    appSettings.remove('access_token');
    appSettings.remove('refresh_token');
    appSettings.remove('token_expiry');
    console.log('🔓 Déconnexion effectuée');
  }

  isAuthenticated(): boolean {
    const token = appSettings.getString('access_token', '');
    const expiry = appSettings.getNumber('token_expiry', 0);
    return !!token && Date.now() < expiry;
  }
}