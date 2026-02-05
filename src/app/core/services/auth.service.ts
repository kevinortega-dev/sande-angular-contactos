import { Injectable } from '@angular/core';

type Perfil = '1' | '2' | '3';

export interface UserSession {
  idUsuario: string;
  nombre: string;
  apellido: string;
  perfil: Perfil;
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  private readonly storageKey = 'session';

  saveSession(session: UserSession): void {
    localStorage.setItem(this.storageKey, JSON.stringify(session));
  }

  getSession(): UserSession | null {
    const raw = localStorage.getItem(this.storageKey);
    return raw ? (JSON.parse(raw) as UserSession) : null;
  }

  clearSession(): void {
  localStorage.removeItem(this.storageKey);

  // ✅ limpiar residuos de sesión
  sessionStorage.removeItem('contactosEliminados');
  sessionStorage.removeItem('pendingContacto');
}

  isLogged(): boolean {
    return !!this.getToken();
  }

  getToken(): string | null {
    return this.getSession()?.token ?? null;
  }

  getPerfil(): Perfil | null {
    return this.getSession()?.perfil ?? null;
  }

  getIdUsuario(): string | null {
    return this.getSession()?.idUsuario ?? null;
  }

  generateToken(): string {
    const a = Date.now().toString(16);
    const b = Math.random().toString(16).slice(2);
    return `${a}-${b}`;
  }
}
