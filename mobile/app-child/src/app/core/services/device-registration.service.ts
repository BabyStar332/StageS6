import { Injectable } from '@angular/core';
import { Http, Device, CoreTypes, Application } from '@nativescript/core';
import * as appSettings from '@nativescript/core/application-settings';
import { enableLocationRequest, getCurrentLocation, Location } from '@nativescript/geolocation';
import { environment } from '../../../environments/environment';
import { AuthService } from './auth.service';

declare const android: any;

@Injectable({
  providedIn: 'root'
})
export class DeviceRegistrationService {
  private apiUrl = environment.apiUrl;
  private deviceId: string = '';
  private registrationInterval: any;
  private isRegistered: boolean = false;

  private get isAndroidPlatform(): boolean {
    return !!Application.android && !!Application.android.context;
  }

  constructor(private authService: AuthService) {
    this.loadOrCreateDeviceId();
  }

  private loadOrCreateDeviceId(): void {
    this.deviceId = appSettings.getString('device_id', '');
    if (!this.deviceId) {
      this.deviceId = this.generateDeviceId();
      appSettings.setString('device_id', this.deviceId);
      console.log('🆕 Nouvel ID appareil généré:', this.deviceId);
    } else {
      console.log('📱 ID appareil existant:', this.deviceId);
    }
  }

  private generateDeviceId(): string {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
      const r = Math.random() * 16 | 0;
      const v = c === 'x' ? r : (r & 0x3 | 0x8);
      return v.toString(16);
    });
  }

  async registerDevice(username: string, password: string): Promise<boolean> {
    try {
      console.log('🔐 Authentification auprès de Keycloak...');
      await this.authService.login(username, password);
      
      const deviceInfo = this.getDeviceInfo();
      const location = await this.getCurrentLocation();
      const batteryLevel = this.getRealBatteryLevel();

      const deviceData = {
        phoneReference: this.deviceId,
        name: deviceInfo.name,
        online: true,
        batteryLevel: batteryLevel,
        gpsSignal: 'GOOD',
        lastConnection: new Date().toISOString()
      };

      console.log('📤 Envoi au serveur:', deviceData);

      const headers = await this.authService.getHeaders();

      const response = await Http.request({
        url: `${this.apiUrl}/devices`,
        method: 'POST',
        headers: headers,
        content: JSON.stringify(deviceData),
        timeout: 30000
      });

      console.log(`📡 Réponse serveur - Status: ${response.statusCode}`);

      if (response.statusCode === 201 || response.statusCode === 200) {
        console.log('✅ Appareil enregistré avec succès');
        
        await this.sendLocation(location.latitude, location.longitude, batteryLevel);
        
        this.isRegistered = true;
        this.startPeriodicUpdates();
        return true;
      } else {
        console.log(`❌ Status non géré: ${response.statusCode}`);
        return false;
      }
    } catch (error) {
      console.error('❌ Erreur enregistrement:', error);
      return false;
    }
  }

  private async sendLocation(latitude: number, longitude: number, batteryLevel: number): Promise<void> {
    try {
      const headers = await this.authService.getHeaders();
      
      const response = await Http.request({
        url: `${this.apiUrl}/locations/record?deviceId=${this.deviceId}&latitude=${latitude}&longitude=${longitude}`,
        method: 'POST',
        headers: headers,
        timeout: 15000
      });
      
      console.log(`📍 Localisation envoyée - Status: ${response.statusCode}`);
    } catch (error) {
      console.error('❌ Erreur envoi localisation:', error);
    }
  }

  private getDeviceInfo(): { name: string; model: string; osVersion: string; appVersion: string } {
    let model = 'Modèle inconnu';
    let osVersion = 'unknown';
    
    if (this.isAndroidPlatform && android && android.os && android.os.Build) {
      try {
        const Build = android.os.Build;
        const manufacturer = Build.MANUFACTURER || '';
        const deviceModel = Build.MODEL || '';
        
        if (manufacturer && deviceModel) {
          model = `${manufacturer} ${deviceModel}`;
        } else if (deviceModel) {
          model = deviceModel;
        }
        
        const release = Build.VERSION.RELEASE || '';
        const sdkInt = Build.VERSION.SDK_INT || 0;
        if (release) {
          osVersion = `Android ${release}`;
          if (sdkInt) osVersion += ` (API ${sdkInt})`;
        }
        
        console.log(`📱 Modèle: ${model}, OS: ${osVersion}`);
      } catch (error) {
        console.error('Erreur récupération infos:', error);
      }
    }
    
    return {
      name: Device.uuid || 'Mon Téléphone',
      model: model,
      osVersion: osVersion,
      appVersion: '1.0.0'
    };
  }

  async getCurrentLocation(): Promise<{ latitude: number; longitude: number }> {
    try {
      await enableLocationRequest();
      const location = await getCurrentLocation({
        desiredAccuracy: CoreTypes.Accuracy.high,
        maximumAge: 5000,
        timeout: 10000
      });
      return { latitude: location.latitude, longitude: location.longitude };
    } catch (error) {
      console.warn('⚠️ Erreur position:', error);
      return { latitude: 0, longitude: 0 };
    }
  }

  private getRealBatteryLevel(): number {
    try {
      const context = Application.android.context;
      
      if (context && android && android.content) {
        const Intent = android.content.Intent;
        const IntentFilter = android.content.IntentFilter;
        
        const intentFilter = new IntentFilter();
        intentFilter.addAction(Intent.ACTION_BATTERY_CHANGED);
        
        const batteryStatus = context.registerReceiver(null, intentFilter);
        
        if (batteryStatus) {
          const BatteryManager = android.os.BatteryManager;
          const level = batteryStatus.getIntExtra(BatteryManager.EXTRA_LEVEL, -1);
          const scale = batteryStatus.getIntExtra(BatteryManager.EXTRA_SCALE, -1);
          
          if (level >= 0 && scale > 0) {
            const percent = Math.round((level / scale) * 100);
            console.log(`🔋 Batterie: ${percent}%`);
            return percent;
          }
        }
        
        if (android.os.Build.VERSION.SDK_INT >= 21) {
          const batteryManager = context.getSystemService(context.BATTERY_SERVICE);
          const BatteryManager = android.os.BatteryManager;
          if (batteryManager && BatteryManager) {
            const level = batteryManager.getIntProperty(BatteryManager.BATTERY_PROPERTY_CAPACITY);
            if (level > 0 && level <= 100) {
              console.log(`🔋 Batterie (API): ${level}%`);
              return level;
            }
          }
        }
      }
    } catch (error) {
      console.error('Erreur batterie:', error);
    }
    
    console.log('⚠️ Batterie par défaut: 75%');
    return 75;
  }

  private startPeriodicUpdates(): void {
    this.stopPeriodicUpdates();
    this.registrationInterval = setInterval(async () => {
      await this.sendUpdate();
    }, environment.updateInterval);
    console.log('⏰ Mises à jour périodiques activées');
  }

  private async sendUpdate(): Promise<void> {
    if (!this.isRegistered) return;
    
    try {
      const location = await this.getCurrentLocation();
      const batteryLevel = this.getRealBatteryLevel();
      const headers = await this.authService.getHeaders();
      
      await Http.request({
        url: `${this.apiUrl}/devices/phone/${this.deviceId}/battery?batteryLevel=${batteryLevel}`,
        method: 'PATCH',
        headers: headers,
        timeout: 10000
      });
      
      await Http.request({
        url: `${this.apiUrl}/devices/phone/${this.deviceId}/connection`,
        method: 'PATCH',
        headers: headers,
        timeout: 10000
      });
      
      await this.sendLocation(location.latitude, location.longitude, batteryLevel);
      
      console.log(`✅ Mise à jour - Batterie: ${batteryLevel}%`);
    } catch (error) {
      console.error('❌ Erreur mise à jour:', error);
    }
  }

  stopPeriodicUpdates(): void {
    if (this.registrationInterval) {
      clearInterval(this.registrationInterval);
      this.registrationInterval = null;
      console.log('⏹️ Mises à jour périodiques arrêtées');
    }
  }

  getDeviceId(): string {
    return this.deviceId;
  }
}