import { Component } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Page, Dialogs } from '@nativescript/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  userData = {
    firstName: '',
    lastName: '',
    email: '',
    username: '',
    password: '',
    nni: ''
  };
  
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private routerExtensions: RouterExtensions,
    private page: Page
  ) {
    this.page.actionBarHidden = true;
  }

  onRegister() {
    if (this.isLoading) return;
    
    if (!this.userData.username || !this.userData.password || !this.userData.email || !this.userData.nni) {
      this.errorMessage = 'Veuillez remplir tous les champs obligatoires';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.register(this.userData).subscribe({
      next: () => {
        this.isLoading = false;
        Dialogs.alert({
          title: "Succès",
          message: "Compte créé avec succès ! Vous pouvez maintenant vous connecter.",
          okButtonText: "Continuer"
        }).then(() => {
          this.routerExtensions.navigate(['/login'], { clearHistory: true });
        });
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = err.error?.message || 'Erreur lors de la création du compte';
      }
    });
  }

  goBack() {
    this.routerExtensions.back();
  }
}
