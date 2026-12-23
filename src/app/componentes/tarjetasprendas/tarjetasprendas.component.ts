import { Component, input, inject, output } from '@angular/core';
import { Router } from '@angular/router';
import { Prenda } from '../../datos/catalogoprendas';
import { PrendaTarjeta } from '../../modelos/prenda-tarjeta';
import { AuthService } from '../../servicios/auth.service';
import { AvisoregistroService } from '../../servicios/avisoregistro.service';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { AvisoborradoService } from '../../servicios/avisoborrado.service';

@Component({
  selector: 'app-tarjetasprendas',
  templateUrl: './tarjetasprendas.component.html',
  styleUrls: ['./tarjetasprendas.component.scss'],
  standalone: true,
  imports: [IonIcon]
})
export class TarjetasprendasComponent {
  private authService = inject(AuthService);
  private avisoregistroService = inject(AvisoregistroService);
  private router = inject(Router);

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

  abrirPrenda() {
    if (this.authService.logueado()) {
      this.router.navigate(['/tabs/detalleprenda', this.obtenerId()]);
    } else {
      this.avisoregistroService.mostrarAviso();
    }
  }

  private avisoborradoService = inject(AvisoborradoService);

  prendaBorrada = output<void>();

  constructor() {
    addIcons({ trashOutline });
  }

  get puedeBorrar(): boolean {
    return this.authService.esAdministradorOModerador() && 'idPrenda' in this.prenda();
  }

  async abrirAvisoBorrado() {
    const prenda = this.prenda();

    if (!this.puedeBorrar || !('idPrenda' in prenda)) {
      return;
    }

    const borrada = await this.avisoborradoService.mostrarAviso(prenda.idPrenda);

    if (borrada) {
      this.prendaBorrada.emit();
    }
  }
}
