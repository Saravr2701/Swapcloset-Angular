import { inject, Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Informe } from '../modelos/informe';

@Injectable({ providedIn: 'root' })
export class InformeService {
  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/informes`;

  obtenerInforme(desde: string, hasta: string): Observable<Informe[]> {
    const params = new HttpParams().set('desde', desde).set('hasta', hasta);

    return this.http.get<Informe[]>(
      `${this.url}/actividad`,
      { params }
    );
  }
}
