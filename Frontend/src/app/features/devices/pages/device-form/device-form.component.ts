import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { DeviceService } from '@app/core/services/device.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';
import { Device } from '@app/core/models/device.model';

@Component({
  selector: 'app-device-form',
  templateUrl: './device-form.component.html',
  styleUrls: ['./device-form.component.scss']
})
export class DeviceFormComponent implements OnInit, OnDestroy {
  deviceForm!: FormGroup;
  isEditMode = false;
  deviceId: string | null = null;
  isLoading = false;
  private subscriptions: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private deviceService: DeviceService,
    private authService: KeycloakAuthService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.checkEditMode();
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  initForm(): void {
    this.deviceForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      phoneReference: ['', [Validators.required, Validators.pattern(/^[A-Z0-9_-]+$/i)]],
      deviceModel: ['', Validators.maxLength(100)],
      osVersion: ['', Validators.maxLength(50)],
      appVersion: ['', Validators.maxLength(50)]
    });
  }

  checkEditMode(): void {
    this.deviceId = this.route.snapshot.paramMap.get('id');
    if (this.deviceId) {
      this.isEditMode = true;
      this.loadDeviceData();
    }
  }

  loadDeviceData(): void {
    this.isLoading = true;
    this.subscriptions.push(
      this.deviceService.getDeviceById(this.deviceId!).subscribe({
        next: (device) => {
          this.deviceForm.patchValue({
            name: device.name,
            phoneReference: device.phoneReference,
            deviceModel: device.deviceModel || '',
            osVersion: device.osVersion || '',
            appVersion: device.appVersion || ''
          });
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading device:', error);
          this.loadingService.error('Erreur lors du chargement des données');
          this.router.navigate(['/devices']);
        }
      })
    );
  }

  onSubmit(): void {
    if (this.deviceForm.invalid) {
      Object.keys(this.deviceForm.controls).forEach(key => {
        this.deviceForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    const formData = this.deviceForm.value;
    const userId = this.authService.getCurrentUser()?.id || '';

    if (this.isEditMode && this.deviceId) {
      this.updateDevice(this.deviceId, formData);
    } else {
      this.createDevice({ ...formData, userId });
    }
  }

  createDevice(deviceData: any): void {
    this.subscriptions.push(
      this.deviceService.createDevice(deviceData).subscribe({
        next: () => {
          this.loadingService.success('Appareil créé avec succès');
          this.router.navigate(['/devices']);
        },
        error: (error) => {
          console.error('Error creating device:', error);
          this.loadingService.error('Erreur lors de la création');
          this.isLoading = false;
        }
      })
    );
  }

  updateDevice(id: string, deviceData: any): void {
    this.subscriptions.push(
      this.deviceService.updateDevice(id, deviceData).subscribe({
        next: () => {
          this.loadingService.success('Appareil mis à jour avec succès');
          this.router.navigate(['/devices']);
        },
        error: (error) => {
          console.error('Error updating device:', error);
          this.loadingService.error('Erreur lors de la mise à jour');
          this.isLoading = false;
        }
      })
    );
  }

  cancel(): void {
    this.router.navigate(['/devices']);
  }

  getControlError(controlName: string): string {
    const control = this.deviceForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) return 'Ce champ est requis';
      if (control.errors?.['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
      if (control.errors?.['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
      if (control.errors?.['pattern']) return 'Format invalide';
    }
    return '';
  }
}