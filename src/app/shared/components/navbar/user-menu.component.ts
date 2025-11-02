import { Component } from '@angular/core';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';

@Component({
  selector: 'app-user-menu',
  standalone: true,
  imports: [MatIconModule, MatButtonModule],
  templateUrl: './user-menu.component.html',
  styleUrls: ['./user-menu.component.css'],
})
export class UserMenuComponent {
  constructor(private auth: AuthService, private router: Router) {}

  logout() {
    const ok = confirm('¿Deseas cerrar sesión?');
    if (ok) {
      this.auth.logout();
      this.router.navigate(['/login']);
    }
  }
}
