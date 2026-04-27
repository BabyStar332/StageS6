import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { UserService } from '@app/core/services/user.service';
import { LoadingService } from '@app/core/services/loading.service';
import { User } from '@app/core/models/user.model';

@Component({
  selector: 'app-user-detail',
  templateUrl: './user-detail.component.html',
  styleUrls: ['./user-detail.component.scss']
})
export class UserDetailComponent implements OnInit, OnDestroy {
  user: User | null = null;
  isLoading = true;
  showResetPassword = false;
  newPassword = '';
  isTemporary = true;
  
  private subscriptions: Subscription[] = [];

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private userService: UserService,
    private loadingService: LoadingService
  ) {}

  ngOnInit(): void {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.loadUser(id);
    }
  }

  ngOnDestroy(): void {
    this.subscriptions.forEach(sub => sub.unsubscribe());
  }

  loadUser(id: string): void {
    this.subscriptions.push(
      this.userService.getUserById(id).subscribe({
        next: (user) => {
          this.user = user;
          this.isLoading = false;
        },
        error: (error) => {
          console.error('Error loading user:', error);
          this.loadingService.error('Utilisateur non trouvé');
          this.router.navigate(['/users']);
        }
      })
    );
  }

  goBack(): void {
    this.router.navigate(['/users']);
  }

  edit(): void {
    if (this.user) {
      this.router.navigate(['/users/edit', this.user.id]);
    }
  }

  deleteUser(): void {
    if (this.user && confirm('Êtes-vous sûr de vouloir supprimer cet utilisateur ? Cette action est irréversible.')) {
      this.subscriptions.push(
        this.userService.deleteUser(this.user!.id).subscribe({
          next: () => {
            this.loadingService.success('Utilisateur supprimé avec succès');
            this.router.navigate(['/users']);
          },
          error: (error) => {
            console.error('Error deleting user:', error);
            this.loadingService.error('Erreur lors de la suppression');
          }
        })
      );
    }
  }

  resetPassword(): void {
    if (!this.user) return;
    
    if (!this.newPassword || this.newPassword.length < 6) {
      this.loadingService.error('Le mot de passe doit contenir au moins 6 caractères');
      return;
    }
    
    this.subscriptions.push(
      this.userService.resetPassword(this.user.id, this.newPassword, this.isTemporary).subscribe({
        next: () => {
          this.loadingService.success('Mot de passe réinitialisé avec succès');
          this.showResetPassword = false;
          this.newPassword = '';
        },
        error: (error) => {
          console.error('Error resetting password:', error);
          this.loadingService.error('Erreur lors de la réinitialisation');
        }
      })
    );
  }

  toggleResetPassword(): void {
    this.showResetPassword = !this.showResetPassword;
    this.newPassword = '';
  }

  formatDate(timestamp: number): string {
    return new Date(timestamp).toLocaleString();
  }

  getRoleBadgeClass(role: string): string {
    const classes: Record<string, string> = {
      'ADMIN': 'admin',
      'PARENT': 'parent',
      'CHILD': 'child'
    };
    return classes[role] || 'default';
  }
}