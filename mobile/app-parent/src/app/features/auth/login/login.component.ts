import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Page } from '@nativescript/core';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent implements OnInit {
  username = '';
  password = '';
  isLoading = false;
  errorMessage = '';

  constructor(
    private authService: AuthService,
    private routerExtensions: RouterExtensions,
    private page: Page
  ) {
    this.page.actionBarHidden = true;
  }

  ngOnInit(): void {
    if (this.authService.isAuthenticated()) {
      this.routerExtensions.navigate(['/dashboard'], { clearHistory: true });
    }
  }

  onLogin() {
    if (!this.username || !this.password) {
      this.errorMessage = 'Veuillez saisir vos identifiants';
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';

    this.authService.login(this.username, this.password).subscribe({
      next: () => {
        this.isLoading = false;
        this.routerExtensions.navigate(['/dashboard'], { clearHistory: true });
      },
      error: (err) => {
        this.isLoading = false;
        this.errorMessage = 'Identifiants incorrects ou erreur serveur';
        console.error(err);
      }
    });
  }

  onRegisterTap() {
    this.routerExtensions.navigate(['/register']);
  }
}
