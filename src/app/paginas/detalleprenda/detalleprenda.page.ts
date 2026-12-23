import { Component, inject, signal } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { IonContent, IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBackOutline, locationOutline, star } from 'ionicons/icons';
import { HeaderComponent } from '../../componentes/header/header.component';
import { DetallePrenda } from '../../modelos/detalle-prenda';
import { PrendaService } from '../../servicios/prenda.service';
import { AuthService } from '../../servicios/auth.service';
import { AvisoborradoService } from '../../servicios/avisoborrado.service';

@Component({
  selector: 'app-detalleprenda',
  templateUrl: './detalleprenda.page.html',
  styleUrls: ['./detalleprenda.page.scss'],
  standalone: true,
  imports: [CommonModule, RouterLink, IonContent, IonIcon, HeaderComponent]
})
export class DetalleprendaPage {

  private prendaService = inject(PrendaService);
  private route = inject(ActivatedRoute);
  private location = inject(Location);
  private router = inject(Router);

  prenda = signal<DetallePrenda | null>(null);
  indiceFoto = 0;
  cargando = signal(true);
  errorDetalle = signal('');

  constructor() {
    addIcons({ arrowBackOutline, locationOutline, star });
  }

  ionViewWillEnter() {
    this.cargarPrenda();
  }

  cargarPrenda() {
    const id = Number(this.route.snapshot.paramMap.get('id'));

    this.prenda.set(null);
    this.cargando.set(true);
    this.errorDetalle.set('');
    this.indiceFoto = 0;

    this.prendaService.obtener(id).subscribe({
      next: (prenda) => {
        this.prenda.set(prenda);
        this.cargando.set(false);
      },
      error: () => {
        this.errorDetalle.set('No se ha podido cargar la prenda');
        this.cargando.set(false);
      }
    });
  }

  get fotosPrenda(): string[] {
    return this.prenda()?.fotos ?? [];
  }

  cambiarFoto(direccion: number) {
    const total = this.fotosPrenda.length;

    if (total === 0) return;

    this.indiceFoto = (this.indiceFoto + direccion + total) % total;
  }

  seleccionarFoto(indice: number) {
    this.indiceFoto = indice;
  }

  get marca(): string {
    return this.prenda()?.marca || 'No indicada';
  }

  get talla(): string {
    return this.prenda()?.talla || 'No indicada';
  }

  get tipoAnuncio(): string {
    if (this.prenda()?.permiteIntercambio && this.prenda()?.permitePrestamo) {
      return 'Préstamo e intercambio';
    }

    if (this.prenda()?.permitePrestamo) {
      return 'Préstamo';
    }

    if (this.prenda()?.permiteIntercambio) {
      return 'Intercambio';
    }

    return '';
  }

  volver() {
    this.location.back();
  }

  abrirPerfil(idUsuario: number) {
    this.router.navigate(['/tabs/perfilusuarios', idUsuario]);
  }

  colores: Record<string, string> = {
    SIN_COLOR_ESPECIFICADO: 'Sin especificar',
    VARIOS_COLORES: 'Varios colores',
    ROSA: 'Rosa',
    ROJO: 'Rojo',
    BLANCO: 'Blanco',
    NEGRO: 'Negro',
    AZUL: 'Azul',
    MORADO: 'Morado',
    MARRON: 'Marrón',
    BEIGE: 'Beige',
    NARANJA: 'Naranja'
  };

  condiciones: Record<string, string> = {
    NUEVA: 'Nueva',
    COMO_NUEVA: 'Como nueva',
    BUEN_ESTADO: 'Buen estado',
    USADO: 'Usado'
  };

  private authService = inject(AuthService);
  private avisoborradoService = inject(AvisoborradoService);

  get esAdministradorOModerador(): boolean {
    return this.authService.esAdministradorOModerador();
  }

  async borrarPrenda(idPrenda: number) {
    if (!this.esAdministradorOModerador) {
      return;
    }

    const borrada = await this.avisoborradoService.mostrarAviso(idPrenda);

    if (borrada) {
      this.router.navigate(['/tabs/iniciotodo'], {
        replaceUrl: true
      });
    }
  }
}
