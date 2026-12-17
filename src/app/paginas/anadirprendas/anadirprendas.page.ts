import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonHeader, IonIcon, IonToolbar} from '@ionic/angular';
import { imageOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import {RouterLink} from "@angular/router";
import { CrearPrenda } from '../../modelos/crear-prenda';
import { PrendaService } from '../../servicios/prenda.service';
import { inject, OnInit  } from '@angular/core';
import { Categoria } from '../../modelos/categoria';
import { CategoriaService } from '../../servicios/categoria.service';
import { DesplegableComponent } from '../../componentes/desplegable/desplegable.component';

@Component({
  selector: 'app-anadirprendas',
  templateUrl: './anadirprendas.page.html',
  styleUrls: ['./anadirprendas.page.scss'],
  imports: [
    IonContent,
    IonHeader,
    IonIcon,
    IonToolbar,
    CommonModule,
    FormsModule,
    RouterLink,
    DesplegableComponent
  ]
})
export class AnadirprendasPage implements OnInit {
  private prendaService = inject(PrendaService);

  //Creamos un array vacio para almacenar si la prenda será prestamo, intercambio o ambas
  tiposSeleccionados: string[] = [];

  constructor() {
    addIcons({ imageOutline });
  }

  tallas = [
    { valor: 'XS', nombre: 'XS' },
    { valor: 'S', nombre: 'S' },
    { valor: 'M', nombre: 'M' },
    { valor: 'L', nombre: 'L' },
    { valor: 'XL', nombre: 'XL' }
  ];

  marcas = [
    { valor: 'Zara', nombre: 'Zara' },
    { valor: 'Bershka', nombre: 'Bershka' },
    { valor: 'H&M', nombre: 'H&M' },
    { valor: 'Shein', nombre: 'Shein' },
    { valor: 'Otra', nombre: 'Otra' }
  ];

  private categoriaService = inject(CategoriaService);

  categorias: Categoria[] = [];
  errorCategorias = '';

  cargarCategorias() {
    this.errorCategorias = '';

    this.categoriaService.listarCategorias().subscribe({
      next: (categorias) => {
        this.categorias = categorias;
      },
      error: () => {
        this.errorCategorias = 'No se han podido cargar las categorías';
      }
    });
  }

  ngOnInit() {
    this.cargarCategorias();
  }

  //Recibe el parámetro del botón pulsado
  seleccionarTipo(tipoSeleccionado: string) {
    //Comprueba si el tipo seleccionado está en el array, si lo está lo elimina, sino lo añade
    if (this.tiposSeleccionados.includes(tipoSeleccionado)) {
      this.tiposSeleccionados = this.tiposSeleccionados.filter(
        tipo => tipo !== tipoSeleccionado
      );
    } else {
      this.tiposSeleccionados.push(tipoSeleccionado);
    }

    this.datos.permitePrestamo = this.tiposSeleccionados.includes('prestamo');

    this.datos.permiteIntercambio = this.tiposSeleccionados.includes('intercambio');
  }

  colores = [
    { valor: 'SIN_COLOR_ESPECIFICADO', nombre: 'Sin especificar' },
    { valor: 'VARIOS_COLORES', nombre: 'Varios colores' },
    { valor: 'ROSA', nombre: 'Rosa' },
    { valor: 'ROJO', nombre: 'Rojo' },
    { valor: 'BLANCO', nombre: 'Blanco' },
    { valor: 'NEGRO', nombre: 'Negro' },
    { valor: 'AZUL', nombre: 'Azul' },
    { valor: 'MORADO', nombre: 'Morado' },
    { valor: 'MARRON', nombre: 'Marrón' },
    { valor: 'BEIGE', nombre: 'Beige' },
    { valor: 'NARANJA', nombre: 'Naranja' }
  ];

  condiciones = [
    { valor: 'NUEVA', nombre: 'Nueva' },
    { valor: 'COMO_NUEVA', nombre: 'Como nueva' },
    { valor: 'BUEN_ESTADO', nombre: 'Buen estado' },
    { valor: 'USADO', nombre: 'Usado' }
  ];

  datos: CrearPrenda = {
    titulo: '',
    descripcion: '',
    marca: '',
    talla: '',
    condicion: '',
    permiteIntercambio: false,
    permitePrestamo: false,
    color: '',
    idCategoria: 0
  };

  get opcionesCategorias() {
    return this.categorias.map(categoria => ({
      valor: categoria.idCategoria,
      nombre: categoria.nombre
    }));
  }
}
