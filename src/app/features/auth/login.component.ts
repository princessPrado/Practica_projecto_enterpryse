import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from './auth.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  template: `
    <section class="login">
      <h1>Iniciar sesión</h1>
      <form [formGroup]="form" (ngSubmit)="ingresar()">
        <div class="field">
          <label for="email">Email</label>
          <input id="email" type="email" formControlName="email" placeholder="admin@demo.com" />
        </div>
        <div class="field">
          <label for="password">Password</label>
          <input id="password" type="password" formControlName="password" placeholder="123456" />
        </div>
        <div class="actions">
          <button type="submit" [disabled]="form.invalid">Entrar</button>
        </div>
        <p class="hint">Usa admin@demo.com / 123456</p>
      </form>
    </section>
  `,
  styles: [
    `
    .login { max-width: 500px; margin: 3rem auto; }
    .field { display: flex; flex-direction: column; margin-bottom: .75rem; }
    input { padding: .5rem; border: 1px solid #ddd; border-radius: 6px; }
    .actions { margin-top: .5rem; }
    .hint { color: #666; font-size: .875rem; }
    `
  ]
})
export class LoginComponent {
  private fb = inject(FormBuilder);
  private auth = inject(AuthService);
  private router = inject(Router);

  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(4)]]
  });

  ingresar(): void {
    if (this.form.invalid) return;
    const { email, password } = this.form.value;
    if (!email || !password) return;
    const ok = this.auth.login(email, password);
    if (ok) {
      this.router.navigateByUrl('/tareas');
    } else {
      alert('Credenciales inválidas');
    }
  }
}