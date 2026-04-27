import { Component, OnInit, OnDestroy } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserService } from '@app/core/services/user.service';
import { LoadingService } from '@app/core/services/loading.service';

@Component({
  selector: 'app-user-form',
  templateUrl: './user-form.component.html',
  styleUrls: ['./user-form.component.scss']
})
export class UserFormComponent implements OnInit, OnDestroy {
  userForm!: FormGroup;
  isEditMode = false;
  userId: string | null = null;
  isLoading = false;
  
  availableRoles = ['ADMIN', 'PARENT', 'CHILD'];
  
  private subscriptions: Subscription[] = [];

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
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
    this.userForm = this.fb.group({
      username: ['', [Validators.required, Validators.minLength(3), Validators.maxLength(50)]],
      email: ['', [Validators.required, Validators.email]],
      firstName: ['', [Validators.maxLength(50)]],
      lastName: ['', [Validators.maxLength(50)]],
      password: ['', [Validators.minLength(6)]],
      nni: ['', [Validators.pattern(/^\d{10}$/)]],
      enabled: [true],
      roles: [[], Validators.required]
    });
  }

  checkEditMode(): void {
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      this.isEditMode = true;
      this.userForm.get('password')?.clearValidators();
      this.loadUserData();
    } else {
      this.userForm.get('password')?.setValidators([Validators.required, Validators.minLength(6)]);
    }
    this.userForm.get('password')?.updateValueAndValidity();
  }

  loadUserData(): void {
    this.isLoading = true;
    this.subscriptions.push(
      this.userService.getUserById(this.userId!).subscribe({
        next: (user) => {
          this.userForm.patchValue({
            username: user.username,
            email: user.email,
            firstName: user.firstName || '',
            lastName: user.lastName || '',
            nni: user.nni || '',
            enabled: user.enabled,
            roles: user.roles
          });
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading user:', error);
          this.loadingService.error('Erreur lors du chargement des données');
          this.router.navigate(['/users']);
        }
      })
    );
  }

  onSubmit(): void {
    if (this.userForm.invalid) {
      Object.keys(this.userForm.controls).forEach(key => {
        this.userForm.get(key)?.markAsTouched();
      });
      return;
    }

    this.isLoading = true;
    const formData = this.userForm.value;

    if (this.isEditMode && this.userId) {
      this.updateUser(this.userId, formData);
    } else {
      this.createUser(formData);
    }
  }

  createUser(userData: any): void {
    this.subscriptions.push(
      this.userService.createUser(userData).subscribe({
        next: () => {
          this.loadingService.success('Utilisateur créé avec succès');
          this.router.navigate(['/users']);
        },
        error: (error) => {
          console.error('Error creating user:', error);
          this.loadingService.error('Erreur lors de la création');
          this.isLoading = false;
        }
      })
    );
  }

  updateUser(id: string, userData: any): void {
    const updateData: any = {
      firstName: userData.firstName,
      lastName: userData.lastName,
      email: userData.email,
      enabled: userData.enabled,
      nni: userData.nni
    };
    
    this.subscriptions.push(
      this.userService.updateUser(id, updateData).subscribe({
        next: () => {
          this.loadingService.success('Utilisateur mis à jour avec succès');
          this.router.navigate(['/users']);
        },
        error: (error) => {
          console.error('Error updating user:', error);
          this.loadingService.error('Erreur lors de la mise à jour');
          this.isLoading = false;
        }
      })
    );
  }

  cancel(): void {
    this.router.navigate(['/users']);
  }

  toggleRole(role: string, event: Event): void {
    const checkbox = event.target as HTMLInputElement;
    const currentRoles = this.userForm.get('roles')?.value || [];
    
    if (checkbox.checked) {
      if (!currentRoles.includes(role)) {
        this.userForm.patchValue({ roles: [...currentRoles, role] });
      }
    } else {
      this.userForm.patchValue({ roles: currentRoles.filter((r: string) => r !== role) });
    }
  }

  isRoleSelected(role: string): boolean {
    return (this.userForm.get('roles')?.value || []).includes(role);
  }

  getControlError(controlName: string): string {
    const control = this.userForm.get(controlName);
    if (control?.touched && control?.invalid) {
      if (control.errors?.['required']) return 'Ce champ est requis';
      if (control.errors?.['email']) return 'Email invalide';
      if (control.errors?.['minlength']) return `Minimum ${control.errors['minlength'].requiredLength} caractères`;
      if (control.errors?.['maxlength']) return `Maximum ${control.errors['maxlength'].requiredLength} caractères`;
      if (control.errors?.['pattern']) return 'Le NNI doit contenir exactement 10 chiffres';
    }
    return '';
  }
}