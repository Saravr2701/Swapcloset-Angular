import { HttpClient } from '@angular/common/http';
import { inject, Service } from '@angular/core';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { LoginRequest, TokenRespuesta } from '../modelos/auth';

@Service()
export class AuthService {

  private http = inject(HttpClient);
  private url = environment.authUrl;

  login(datos: LoginRequest): Observable<TokenRespuesta> {
    return this.http.post<TokenRespuesta>(`${this.url}/login`, datos);
  }

  guardarToken(token: string) {
    localStorage.setItem('token', token);
  }

  token(): string | null {
    return localStorage.getItem('token');
  }

  logueado(): boolean {
    return this.token() !== null;
  }

  cerrarSesion() {
    localStorage.removeItem('token');
  }

  obtenerRol(): string | null {
    const token = this.token();

    if (!token) {
      return null;
    }

    try {
      const contenido = token.split('.')[1]
        .replace(/-/g, '+')
        .replace(/_/g, '/');

      const datos = JSON.parse(atob(contenido));

      if (!datos.exp || datos.exp * 1000 <= Date.now()) {
        return null;
      }

      return datos.rol ?? null;

    } catch {
      return null;
    }
  }

  esAdministradorOModerador(): boolean {
    const rol = this.obtenerRol();

    return rol === 'ADMINISTRADOR' || rol === 'MODERADOR';
  }

  puedeGenerarInforme(): boolean {
    return this.esAdministradorOModerador();
  }
}
