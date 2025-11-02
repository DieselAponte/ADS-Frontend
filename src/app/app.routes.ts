import { Routes } from '@angular/router';
import { LoginComponent } from './features/auth/login/login.component';
import { MainLayoutComponent } from './layout/main-layout/main-layout.component';
import { AuthGuard } from './core/guards/auth.guard';
import { RoleGuard } from './core/guards/role.guard';

export const routes: Routes = [
  { path: '', redirectTo: 'login', pathMatch: 'full' },
  { path: 'login', component: LoginComponent },
  {
    path: '',
    component: MainLayoutComponent,
    canActivate: [AuthGuard],
    children: [
      {
        path: 'programacion',
        canActivate: [RoleGuard],
        data: { roles: ['Supervisor de Programación'] },
        loadChildren: () =>
          import('./features/GestionProgramacion/programacion.routes').then((m) => m.PROGRAMACION_ROUTES),
      },
    ],
  },
  { path: '**', redirectTo: 'login' },
];
