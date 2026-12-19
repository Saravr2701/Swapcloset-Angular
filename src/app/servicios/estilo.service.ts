import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Estilo } from '../modelos/estilo';

@Injectable({ providedIn: 'root' })
export class EstiloService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/estilos`;

  listarEstilos(): Observable<Estilo[]> {
    return this.http.get<Estilo[]>(this.url);
  }
}
