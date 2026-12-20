import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import {IonContent, IonHeader, IonIcon, IonToolbar, ModalController} from '@ionic/angular';
import { imageOutline, closeOutline } from 'ionicons/icons';
import { addIcons } from 'ionicons';
import {RouterLink, Router} from "@angular/router";
import { CrearPrenda } from '../../modelos/crear-prenda';
import { PrendaService } from '../../servicios/prenda.service';
import { inject, OnInit, OnDestroy  } from '@angular/core';
import { Categoria } from '../../modelos/categoria';
import { CategoriaService } from '../../servicios/categoria.service';
import { DesplegableComponent } from '../../componentes/desplegable/desplegable.component';
import { firstValueFrom } from 'rxjs';
import { PublicadoComponent } from '../../componentes/publicado/publicado.component';
import { Estilo } from '../../modelos/estilo';
import { EstiloService } from '../../servicios/estilo.service';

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
    DesplegableComponent
  ]
})

export class AnadirprendasPage implements OnInit, OnDestroy {
  private prendaService = inject(PrendaService);
  private router = inject(Router);
  private modalController = inject(ModalController);
  private estiloService = inject(EstiloService);

  estilos: Estilo[] = [];
  errorEstilos = '';

  //Creamos un array vacio para almacenar si la prenda será prestamo, intercambio o ambas
  tiposSeleccionados: string[] = [];
  fotos: File[] = [];
  vistasPrevias: string[] = [];

  maxFotos = 5;
  errorFotos = '';
  indicePrincipal = 0;

  publicando = false;
  errorPublicacion = '';

  idPrendaBorrador: number | null = null;
  fotosSubidas = 0;

  constructor() {
    addIcons({ imageOutline, closeOutline });
  }

  get tallas() {
    const categoria = this.categorias.find(
      c => c.idCategoria === this.datos.idCategoria
    )?.nombre;

    let valores: string[] = [];

    switch (categoria) {

      case 'Zapatos':
      case 'Calzado':
        valores = ['35', '36', '37', '38', '39', '40', '41', '42', '43', '44', '45', '46'];
        break;

      case 'Pantalones':
      case 'Faldas':
      case 'Vestidos':
        valores = ['34', '36', '38', '40', '42', '44', '46', '48', '50', 'XS', 'S', 'M', 'L', 'XL', 'XXL'];
        break;

      case 'Accesorios':
        return [{ valor: 'Única', nombre: 'Talla única' }];

      case undefined:
        return [];

      default:
        valores = ['XS', 'S', 'M', 'L', 'XL', 'XXL'];
    }

    return valores.map(talla => ({
      valor: talla,
      nombre: talla
    }));
  }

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
    this.cargarEstilos();
  }

  ngOnDestroy() {
    for (const url of this.vistasPrevias) {
      URL.revokeObjectURL(url);
    }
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
    idCategoria: 0,
    idEstilo: 0
  };

  get opcionesCategorias() {
    return this.categorias.map(categoria => ({
      valor: categoria.idCategoria,
      nombre: categoria.nombre
    }));
  }

  get opcionesEstilos() {
    return this.estilos.map(estilo => ({
      valor: estilo.idEstilo,
      nombre: estilo.nombre
    }));
  }

  seleccionarFotos(evento: Event) {
    const input = evento.target as HTMLInputElement;

    if (!input.files) {
      return;
    }

    this.errorFotos = '';

    for (const archivo of Array.from(input.files)) {
      if (this.fotos.length >= this.maxFotos) {
        this.errorFotos = 'Puedes añadir un máximo de 5 fotografías';
        break;
      }

      if (!['image/jpeg', 'image/png'].includes(archivo.type)) {
        this.errorFotos = 'Solo se permiten imágenes JPG y PNG';
        continue;
      }

      if (archivo.size > 5 * 1024 * 1024) {
        this.errorFotos = 'Cada fotografía debe pesar menos de 5 MB';
        continue;
      }

      this.fotos.push(archivo);

      this.vistasPrevias.push(URL.createObjectURL(archivo));
    }
    input.value = '';
  }

  eliminarFoto(indice: number) {
    URL.revokeObjectURL(this.vistasPrevias[indice]);

    this.fotos.splice(indice, 1);
    this.vistasPrevias.splice(indice, 1);
    this.errorFotos = '';

    if (indice === this.indicePrincipal) {
      this.indicePrincipal = 0;
    } else if (indice < this.indicePrincipal) {
      this.indicePrincipal--;
    }

    this.errorFotos = '';
  }

  establecerPrincipal(indice: number) {
    this.indicePrincipal = indice;
  }

  validarFormulario(): boolean {
    this.errorPublicacion = '';

    if (this.fotos.length === 0) {
      this.errorPublicacion = 'Debes añadir al menos una fotografía';
      return false;
    }

    if (!this.datos.titulo.trim()) {
      this.errorPublicacion = 'Introduce el nombre del artículo';
      return false;
    }

    if (!this.datos.talla) {
      this.errorPublicacion = 'Selecciona una talla';
      return false;
    }

    if (this.datos.idCategoria <= 0) {
      this.errorPublicacion = 'Selecciona una categoría';
      return false;
    }

    if (!this.datos.marca) {
      this.errorPublicacion = 'Selecciona una marca';
      return false;
    }

    if (!this.datos.color) {
      this.errorPublicacion = 'Selecciona un color';
      return false;
    }

    if (!this.datos.condicion) {
      this.errorPublicacion = 'Selecciona el estado de la prenda';
      return false;
    }

    if (!this.datos.permitePrestamo &&
      !this.datos.permiteIntercambio) {

      this.errorPublicacion = 'Selecciona al menos un tipo de anuncio';
      return false;
    }

    if (!this.datos.descripcion.trim()) {
      this.errorPublicacion = 'Introduce una descripción';
      return false;
    }

    if (this.datos.idEstilo <= 0) {
      this.errorPublicacion = 'Selecciona un estilo';
      return false;
    }

    return true;
  }

  obtenerFotosOrdenadas(): File[] {
    const fotosOrdenadas = [...this.fotos];

    const fotoPrincipal = fotosOrdenadas.splice(this.indicePrincipal, 1)[0];

    fotosOrdenadas.unshift(fotoPrincipal);

    return fotosOrdenadas;
  }

  async publicarPrenda() {
    if (this.publicando) {
      return;
    }

    if (!this.validarFormulario()) {
      return;
    }

    this.publicando = true;

    try {
      if (this.idPrendaBorrador === null) {
        this.idPrendaBorrador = await firstValueFrom(this.prendaService.crearPrenda(this.datos));
      }

      const fotosOrdenadas = this.obtenerFotosOrdenadas();

      for (let i = this.fotosSubidas; i < fotosOrdenadas.length; i++) {
        await firstValueFrom(
          this.prendaService.subirFoto(this.idPrendaBorrador, fotosOrdenadas[i])
        );
        this.fotosSubidas++;
      }

      await firstValueFrom(this.prendaService.publicarPrenda(this.idPrendaBorrador));

      this.limpiarFormulario();

      await this.mostrarPublicado();
    } catch (error) {
      console.error('Error al publicar la prenda:', error);

      this.errorPublicacion = 'No se ha podido completar la publicación. Inténtalo de nuevo';

    } finally {
      this.publicando = false;
    }
  }

  limpiarFormulario() {
    this.datos = {
      titulo: '',
      descripcion: '',
      marca: '',
      talla: '',
      condicion: '',
      permiteIntercambio: false,
      permitePrestamo: false,
      color: '',
      idCategoria: 0,
      idEstilo: 0
    };

    this.tiposSeleccionados = [];

    for (const url of this.vistasPrevias) {
      URL.revokeObjectURL(url);
    }

    this.fotos = [];
    this.vistasPrevias = [];
    this.indicePrincipal = 0;

    this.errorFotos = '';
    this.errorPublicacion = '';

    this.idPrendaBorrador = null;
    this.fotosSubidas = 0;
  }

  async mostrarPublicado() {
    const modal = await this.modalController.create({
      component: PublicadoComponent,
      cssClass: 'aviso-publicado',
      backdropDismiss: true
    });

    await modal.present();

    const { role } = await modal.onDidDismiss();

    if (role === 'inicio') {
      await this.router.navigate(['/tabs/iniciotodo']);
    }
  }

  cargarEstilos() {
    this.errorEstilos = '';

    this.estiloService.listarEstilos().subscribe({
      next: (estilos) => {
        this.estilos = estilos;
      },
      error: () => {
        this.errorEstilos = 'No se han podido cargar los estilos';
      }
    });
  }

  seleccionarCategoria(idCategoria: number) {
    if (this.datos.idCategoria !== idCategoria) {
      this.datos.idCategoria = idCategoria;
      this.datos.talla = '';
    }
  }
}
