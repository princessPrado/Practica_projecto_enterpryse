import { Injectable, signal } from '@angular/core';

const AUTH_KEY = 'auth_token';

@Injectable({ providedIn: 'root' })
export class AuthService {
  private _autenticado = signal<boolean>(this.isLoggedIn());

  isLoggedIn(): boolean {
    return !!localStorage.getItem(AUTH_KEY);
  }

  autenticado() {
    return this._autenticado();
  }

  login(email: string, password: string): boolean {
    // Credenciales de ejemplo
    if (email === 'admin@demo.com' && password === '123456') {
      localStorage.setItem(AUTH_KEY, 'ok');
      this._autenticado.set(true);
      return true;
    }
    return false;
  }

  logout(): void {
    localStorage.removeItem(AUTH_KEY);
    this._autenticado.set(false);
  }
}