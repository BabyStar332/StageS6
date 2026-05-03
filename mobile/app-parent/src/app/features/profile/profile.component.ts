import { Component, OnInit } from '@angular/core';
import { RouterExtensions } from '@nativescript/angular';
import { Observable } from 'rxjs';
import { AuthService } from '../../core/services/auth.service';
import { User } from '../../core/models';

@Component({
  selector: 'app-profile',
  templateUrl: './profile.component.html',
  styleUrls: ['./profile.component.css']
})
export class ProfileComponent implements OnInit {
  user$: Observable<User | null>;

  constructor(
    private authService: AuthService,
    private routerExtensions: RouterExtensions
  ) {
    this.user$ = this.authService.currentUser$;
  }

  ngOnInit(): void {}

  onBack(): void {
    this.routerExtensions.back();
  }

  onLogout(): void {
    this.authService.logout();
    // this.routerExtensions.navigate(['/login'], { clearHistory: true });
  }

  onEditProfile(): void {
    // Edit profile logic
  }
}
