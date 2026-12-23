import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { PrendaTarjeta } from '../modelos/prenda-tarjeta';
import { Pagina } from '../modelos/pagina';
import { FiltroPrendas } from '../modelos/filtro-prendas';
import { CrearPrenda } from '../modelos/crear-prenda';
import { DetallePrenda } from '../modelos/detalle-prenda';

@Injectable({ providedIn: 'root' })
export class PrendaService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/prendas`;

  listar(filtros: FiltroPrendas = {}): Observable<Pagina<PrendaTarjeta>> {
    let params = new HttpParams();

    for (const [clave, valor] of Object.entries(filtros)) {
      if (valor !== undefined && valor !== null && valor !== '') {
        params = params.set(clave, valor);
      }
    }

    return this.http.get<Pagina<PrendaTarjeta>>(`${this.url}/prendasPaginadas`, { params });
  }

  crearPrenda(datos: CrearPrenda): Observable<number> {
    return this.http.post<number>(
      `${this.url}/crearPrenda`,
      datos
    );
  }

  subirFoto(idPrenda: number, archivo: File): Observable<void> {
    const formData = new FormData();

    formData.append('archivo', archivo);

    return this.http.post<void>(
      `${this.url}/${idPrenda}/fotos`,
      formData
    );
  }

  publicarPrenda(idPrenda: number): Observable<void> {
    return this.http.patch<void>(
      `${this.url}/${idPrenda}/publicarPrenda`,
      null
    );
  }

  obtener(id: number): Observable<DetallePrenda> {
    return this.http.get<DetallePrenda>(`${this.url}/${id}`);
  }

  eliminarPrenda(idPrenda: number): Observable<void> {
    return this.http.patch<void>(
      `${this.url}/eliminarPrendaLogico/${idPrenda}`,
      null
    );
  }
}
