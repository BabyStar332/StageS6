import { Component, OnInit, OnDestroy } from '@angular/core';
import { DeviceRegistrationService } from './core/services/device-registration.service';
import { LocationService } from './core/services/location.service';
import { Dialogs } from '@nativescript/core';

@Component({
  selector: 'ns-app',
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent implements OnInit, OnDestroy {
  statusMessage: string = 'Initialisation...';
  isRunning: boolean = false;
  retryCount: number = 0;

  // Identifiants Keycloak - admin/admin
  private readonly username: string = 'admin';
  private readonly password: string = 'admin';

  constructor(
    private deviceRegistrationService: DeviceRegistrationService,
    private locationService: LocationService
  ) {
    console.log('🏗️ Constructeur AppComponent appelé');
  }

  async ngOnInit(): Promise<void> {
    await this.initializeApp();
  }

  async initializeApp(): Promise<void> {
    try {
      this.statusMessage = 'Authentification et enregistrement...';
      console.log('🔐 Tentative de connexion avec admin/admin');
      
      const registered = await this.deviceRegistrationService.registerDevice(this.username, this.password);

      if (registered) {
        const deviceId = this.deviceRegistrationService.getDeviceId();
        await this.locationService.startWatching(deviceId);
        this.statusMessage = 'Suivi actif ✅';
        this.isRunning = true;
        this.retryCount = 0;
        console.log('✅ Application démarrée avec succès');
      } else {
        await this.handleError('Échec de l\'enregistrement');
      }
    } catch (error) {
      console.error('❌ Erreur:', error);
      await this.handleError(`Erreur: ${error}`);
    }
  }

  async handleError(message: string): Promise<void> {
    this.statusMessage = message;
    this.isRunning = false;
    
    if (this.retryCount < 3) {
      this.retryCount++;
      this.statusMessage = `Tentative de reconnexion ${this.retryCount}/3...`;
      console.log(`🔄 Nouvelle tentative dans 5 secondes (${this.retryCount}/3)`);
      
      setTimeout(() => {
        this.initializeApp();
      }, 5000);
    } else {
      this.statusMessage = 'Échec définitif ❌';
      console.error('❌ Échec après 3 tentatives');
      
      await Dialogs.alert({
        title: "Erreur",
        message: "Impossible de se connecter au serveur. Vérifiez votre connexion.",
        okButtonText: "OK"
      });
    }
  }

  async onLogout(): Promise<void> {
    this.locationService.stopWatching();
    this.deviceRegistrationService.stopPeriodicUpdates();
    this.isRunning = false;
    this.statusMessage = 'Déconnecté';
    console.log('🔓 Déconnexion effectuée');
  }

  ngOnDestroy(): void {
    this.locationService.stopWatching();
    this.deviceRegistrationService.stopPeriodicUpdates();
  }
}