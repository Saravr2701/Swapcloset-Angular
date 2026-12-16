import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PrendaTarjeta } from '../modelos/prenda-tarjeta';
import { Pagina } from '../modelos/pagina';

@Injectable({ providedIn: 'root' })
export class PrendaService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/prendas`;

  listar(): Observable<Pagina<PrendaTarjeta>> {
    return this.http.get<Pagina<PrendaTarjeta>>(
      `${this.url}/prendasPaginadas`
    );
  }
}
