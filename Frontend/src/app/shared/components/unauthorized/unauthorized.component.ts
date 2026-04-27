import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { KeycloakAuthService } from '@app/core/services/keycloak-auth.service';

@Component({
  selector: 'app-unauthorized',
  templateUrl: './unauthorized.component.html',
  styleUrls: ['./unauthorized.component.scss']
})
export class UnauthorizedComponent {
  constructor(
    private router: Router,
    private authService: KeycloakAuthService
  ) {}

  goToLogin(): void {
    this.authService.redirectToLogin();
  }
}