import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, Validators, FormGroup, ReactiveFormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../../core/services/auth.service';
import { MatCardModule } from '@angular/material/card';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, MatCardModule, MatFormFieldModule, MatInputModule, MatButtonModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css'],
})
export class LoginComponent {
  loading = false;
  error: string | null = null;
  form!: FormGroup;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router) {
    this.form = this.fb.group({
      username: ['', [Validators.required]],
      password: ['', [Validators.required]],
    });
  }

  submit() {
    if (this.form.invalid) return;
    const { username, password } = this.form.value;
    this.loading = true;
    this.error = null;
    this.auth
      .login(String(username), String(password))
      .subscribe({
        next: (user) => {
          // Redirect by role; first module: Programación
          if (user.role === 'Supervisor de Programación') {
            this.router.navigate(['/programacion']);
          } else {
            // For other roles, we can later route to their modules
            this.router.navigate(['/programacion']);
          }
        },
        error: (e) => {
          this.error = e?.message || 'Error de autenticación';
          this.loading = false;
        },
        complete: () => (this.loading = false),
      });
  }
}
