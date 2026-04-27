import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { GeofenceZoneService } from '@app/core/services/geofence-zone.service';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';
import { LoadingService } from '@app/core/services/loading.service';

@Component({
  selector: 'app-zone-form',
  templateUrl: './zone-form.component.html',
  styleUrls: ['./zone-form.component.scss']
})
export class ZoneFormComponent implements OnInit, OnDestroy {
  zoneForm!: FormGroup;
  isEditMode = false;
  zoneId: string | null = null;
  isLoading = false;
  private subscriptions: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private geofenceZoneService: GeofenceZoneService,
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
    this.zoneForm = this.fb.group({
      name: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(100)]],
      latitude: ['', [Validators.required, Validators.min(-90), Validators.max(90)]],
      longitude: ['', [Validators.required, Validators.min(-180), Validators.max(180)]],
      radiusMeters: ['', [Validators.required, Validators.min(1), Validators.max(50000)]]
    });
  }

  checkEditMode(): void {
    this.zoneId = this.route.snapshot.paramMap.get('id');
    if (this.zoneId) {
      this.isEditMode = true;
      this.loadZoneData();
    }
  }

  loadZoneData(): void {
    this.isLoading = true;
    this.subscriptions.push(
      this.geofenceZoneService.getZoneById(this.zoneId!).subscribe({
        next: (zone) => {
          this.zoneForm.patchValue({
            name: zone.name,
            latitude: zone.latitude,
            longitude: zone.longitude,
            radiusMeters: zone.radiusMeters
          });
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading zone:', error);
          this.loadingService.error('Erreur lors du chargement des données');
          this.router.navigate(['/geofence']);
        }
      })
    );
  }

  onSubmit(): void {
    if (this.zoneForm.invalid) {
      Object.keys(this.zoneForm.controls).forEach(key => {
        this.zoneForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    const formData = this.zoneForm.value;
    const userId = this.authService.getCurrentUser()?.id || '';

    if (this.isEditMode && this.zoneId) {
      this.updateZone(this.zoneId, formData);
    } else {
      this.createZone({ ...formData, userId });
    }
  }

  createZone(zoneData: any): void {
    this.subscriptions.push(
      this.geofenceZoneService.createZone(zoneData).subscribe({
        next: () => {
          this.loadingService.success('Zone créée avec succès');
          this.router.navigate(['/geofence']);
        },
        error: (error) => {
          console.error('Error creating zone:', error);
          this.loadingService.error('Erreur lors de la création');
          this.isLoading = false;
        }
      })
    );
  }

  updateZone(id: string, zoneData: any): void {
    this.subscriptions.push(
      this.geofenceZoneService.updateZone(id, zoneData).subscribe({
        next: () => {
          this.loadingService.success('Zone mise à jour avec succès');
          this.router.navigate(['/geofence']);
        },
        error: (error) => {
          console.error('Error updating zone:', error);
          this.loadingService.error('Erreur lors de la mise à jour');
          this.isLoading = false;
        }
      })
    );
  }

  cancel(): void {
    this.router.navigate(['/geofence']);
  }

  getControlError(controlName: string): string {
    const control = this.zoneForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) return 'Ce champ est requis';
      if (control.errors?.['min']) return `La valeur minimale est ${control.errors['min'].min}`;
      if (control.errors?.['max']) return `La valeur maximale est ${control.errors['max'].max}`;
      if (control.errors?.['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
      if (control.errors?.['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
    }
    return '';
  }
}