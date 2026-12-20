import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Perfil, ModificarPerfil } from '../modelos/perfil';

@Injectable({ providedIn: 'root' })
export class PerfilService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/usuarios`;

  obtenerMiPerfil(): Observable<Perfil> {
    return this.http.get<Perfil>(`${this.url}/me`);
  }

  modificarMiPerfil(datos: ModificarPerfil): Observable<void> {
    return this.http.put<void>(`${this.url}/me`, datos);
  }
}
