import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { CommonModule } from '@angular/common';
import { MatListModule } from '@angular/material/list';
import { AuthService, AuthUser } from '../../../core/services/auth.service';

interface NavItem {
  label: string;
  route: string;
}

@Component({
  selector: 'app-sidebar',
  standalone: true,
  imports: [CommonModule, RouterLink, MatListModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent {
  @Input() title = 'ADS';

  user: AuthUser | null = null;
  items: NavItem[] = [];

  constructor(private auth: AuthService) {
    this.user = this.auth.getCurrentUser();
    this.items = this.getItemsForRole();
  }

  private getItemsForRole(): NavItem[] {
    const role = this.user?.role;
    if (role === 'Supervisor de Programación') {
      return [
        { label: 'Lista de Requerimientos', route: '/programacion/lista-requerimientos' },
      ];
    }
    if (role === 'Supervisor de Compra') {
      return [
        { label: 'Gestión de Compras (WIP)', route: '/compras' },
      ];
    }
    if (role === 'Supervisor de Distribución') {
      return [
        { label: 'Gestión de Distribución (WIP)', route: '/distribucion' },
      ];
    }
    if (role === 'Supervisor de Almacenamiento') {
      return [
        { label: 'Gestión de Almacenamiento (WIP)', route: '/almacenamiento' },
      ];
    }
    return [];
  }
}
