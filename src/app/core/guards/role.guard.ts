import { Injectable } from '@angular/core';
import { ActivatedRouteSnapshot, CanActivate, Router, UrlTree } from '@angular/router';
import { AuthService, UserRole } from '../services/auth.service';

@Injectable({ providedIn: 'root' })
export class RoleGuard implements CanActivate {
  constructor(private auth: AuthService, private router: Router) {}

  canActivate(route: ActivatedRouteSnapshot): boolean | UrlTree {
    const allowed: UserRole[] | undefined = route.data['roles'];
    const current = this.auth.getCurrentUser();
    if (current && (!allowed || allowed.includes(current.role))) {
      return true;
    }
    // If not allowed, send to login
    return this.router.parseUrl('/login');
  }
}
