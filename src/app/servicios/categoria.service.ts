import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';
import { Categoria } from '../modelos/categoria';

@Injectable({ providedIn: 'root' })
export class CategoriaService {

  private http = inject(HttpClient);
  private url = `${environment.apiUrl}/categorias`;

  listarCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.url);
  }
}
