import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { Prenda } from '../../datos/catalogoprendas';
import { PrendaTarjeta } from '../../modelos/prenda-tarjeta';

@Component({
  selector: 'app-tarjetasprendas',
  templateUrl: './tarjetasprendas.component.html',
  styleUrls: ['./tarjetasprendas.component.scss'],
  standalone: true,
  imports: [RouterLink]
})
export class TarjetasprendasComponent {
  //Creamos una variable en la que es obliagtorio introducir una prenda (la prenda que mostraremos)
  prenda = input.required<Prenda | PrendaTarjeta>();

  obtenerId(): number | string {
    const prenda = this.prenda();

    return 'idPrenda' in prenda
      ? prenda.idPrenda
      : prenda.id;
  }

  obtenerFoto(): string {
    const prenda = this.prenda();

    return 'fotoPrincipal' in prenda
      ? prenda.fotoPrincipal
      : prenda.imagen[0];
  }

  obtenerMarca(): string {
    const prenda = this.prenda();

    return 'marca' in prenda
      ? prenda.marca
      : prenda.subtitulo;
  }

  obtenerEtiqueta(): string {
    const prenda = this.prenda();

    if ('etiqueta' in prenda) {
      return prenda.etiqueta;
    }

    if (prenda.permiteIntercambio && prenda.permitePrestamo) {
      return 'Intercambio y préstamo';
    }

    if (prenda.permiteIntercambio) {
      return 'Intercambio';
    }

    if (prenda.permitePrestamo) {
      return 'Préstamo';
    }

    return '';
  }
}
