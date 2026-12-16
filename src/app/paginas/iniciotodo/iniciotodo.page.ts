import { Component, inject, OnInit, signal } from '@angular/core';import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonSpinner} from '@ionic/angular';
import { TarjetasprendasComponent } from '../../componentes/tarjetasprendas/tarjetasprendas.component';
import { HeaderComponent } from '../../componentes/header/header.component';
import { PrendaService } from '../../servicios/prenda.service';
import { PrendaTarjeta } from '../../modelos/prenda-tarjeta';

@Component({
  selector: 'app-iniciotodo',
  templateUrl: './iniciotodo.page.html',
  styleUrls: ['./iniciotodo.page.scss'],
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

export class IniciotodoPage implements OnInit {

  private prendaService = inject(PrendaService);

  prendas = signal<PrendaTarjeta[]>([]);
  cargando = signal(true);
  error = signal('');

  ngOnInit() {
    this.cargar();
  }

  cargar() {
    this.cargando.set(true);
    this.error.set('');

    this.prendaService.listar().subscribe({
      next: pagina => {
        this.prendas.set(pagina.content);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar las prendas');
        this.cargando.set(false);
      }
    });
  }

  limpiar() {
    console.log('Limpiando filtros...');
  }
}
