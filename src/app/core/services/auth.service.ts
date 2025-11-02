import { Injectable } from '@angular/core';
import { BehaviorSubject, Observable, of, throwError } from 'rxjs';
import { delay, tap } from 'rxjs/operators';

export type UserRole =
  | 'Supervisor de Programación'
  | 'Supervisor de Compra'
  | 'Supervisor de Distribución'
  | 'Supervisor de Almacenamiento';

export interface AuthUser {
  username: string;
  displayName: string;
  role: UserRole;
}

interface MockUser extends AuthUser {
  password: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  // No persistence required per requirements
  private readonly mockUsers: MockUser[] = [
    {
      username: 'sup.programacion',
      password: '123456',
      displayName: 'Supervisor de Programación',
      role: 'Supervisor de Programación',
    },
    {
      username: 'sup.compra',
      password: '123456',
      displayName: 'Supervisor de Compra',
      role: 'Supervisor de Compra',
    },
    {
      username: 'sup.distribucion',
      password: '123456',
      displayName: 'Supervisor de Distribución',
      role: 'Supervisor de Distribución',
    },
    {
      username: 'sup.almacenamiento',
      password: '123456',
      displayName: 'Supervisor de Almacenamiento',
      role: 'Supervisor de Almacenamiento',
    },
  ];

  private readonly currentUserSubject = new BehaviorSubject<AuthUser | null>(null);

  readonly currentUser$ = this.currentUserSubject.asObservable();

  login(username: string, password: string): Observable<AuthUser> {
    const user = this.mockUsers.find(
      (item) =>
        item.username.toLowerCase() === username.trim().toLowerCase() &&
        item.password === password
    );

    if (!user) {
      return throwError(() => new Error('Credenciales inválidas'));
    }

    const authUser: AuthUser = {
      username: user.username,
      displayName: user.displayName,
      role: user.role,
    };

    return of(authUser).pipe(
      delay(400),
      tap((value) => this.currentUserSubject.next(value))
    );
  }

  logout(): void {
    this.currentUserSubject.next(null);
  }

  getCurrentUser(): AuthUser | null {
    return this.currentUserSubject.value;
  }

  isAuthenticated(): boolean {
    return this.getCurrentUser() !== null;
  }

  hasRole(role: UserRole): boolean {
    return this.getCurrentUser()?.role === role;
  }

  // Persistence intentionally omitted
}