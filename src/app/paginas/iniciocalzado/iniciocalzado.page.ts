import {Component, inject, signal} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonSpinner} from '@ionic/angular';

import { TarjetasprendasComponent } from '../../componentes/tarjetasprendas/tarjetasprendas.component';
import { HeaderComponent } from '../../componentes/header/header.component';

import { CATALOGO_PRENDAS } from '../../datos/catalogoprendas';
import {PrendaService} from "../../servicios/prenda.service";
import {PrendaTarjeta} from "../../modelos/prenda-tarjeta";

@Component({
  selector: 'app-iniciocalzado',
  templateUrl: './iniciocalzado.page.html',
  styleUrls: ['./iniciocalzado.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    CommonModule,
    FormsModule,
    TarjetasprendasComponent,
    HeaderComponent,
    IonSpinner
  ]
})
export class IniciocalzadoPage {
  private prendaService = inject(PrendaService);

  prendas = signal<PrendaTarjeta[]>([]);
  cargando = signal(true);
  error = signal('');

  ionViewWillEnter() {this.cargar();}

  cargar() {
    this.cargando.set(true);
    this.error.set('');

    this.prendaService.listar({ idCategoria: 6 }).subscribe({
      next: pagina => {
        this.prendas.set(pagina.content);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar los zapatos');
        this.cargando.set(false);
      }
    });
  }
}
