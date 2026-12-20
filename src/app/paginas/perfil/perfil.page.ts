import { Component, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { Router } from '@angular/router';
import { MIS_PRENDAS } from '../../datos/misprendas';
import { Perfil } from '../../modelos/perfil';
import { PerfilService } from '../../servicios/perfil.service';
import {IonContent, IonHeader, IonToolbar, IonIcon, IonButton} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { DesplegableComponent } from '../../componentes/desplegable/desplegable.component';
import {locationOutline, star, settingsOutline, notificationsOutline} from 'ionicons/icons';
import { Estilo } from '../../modelos/estilo';
import { EstiloService } from '../../servicios/estilo.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.page.html',
  styleUrls: ['./perfil.page.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    IonContent,
    IonHeader,
    IonToolbar,
    IonIcon,
    IonButton,
    DesplegableComponent
  ]
})

//No separo los datos del ts principal (como las prendas o lso recordatorios) porque solo es un perfil y se eliminará al conectar con la BD
export class PerfilPage {

  editandoEstilos = false;
  editandoTallas = false;

  guardandoTallas = signal(false);
  errorTallas = signal('');

  tallasEdicion = {
    tallaZapatos: '',
    tallaPantalon: '',
    tallaCamiseta: ''
  };

  opcionesZapatos = [35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46]
    .map(talla => ({
      valor: `T${talla}`,
      nombre: talla.toString()
    }));

  opcionesPantalon = [34, 36, 38, 40, 42, 44, 46, 48, 50]
    .map(talla => ({
      valor: `T${talla}`,
      nombre: talla.toString()
    }));

  opcionesCamiseta = ['XS', 'S', 'M', 'L', 'XL', 'XXL']
    .map(talla => ({
      valor: talla,
      nombre: talla
    }));

  private perfilService = inject(PerfilService);
  private estiloService = inject(EstiloService);

  datosPerfil = signal<Perfil | null>(null);
  cargando = signal(true);
  errorPerfil = signal('');

  tusPrendas = MIS_PRENDAS;

  tusPrendasTemporales = [
    {
      id: 1,
      imagenEntregada: 'assets/bolsocuerdasmarron.png',
      imagenRecibida: 'assets/bolsoestampadomarron.png',
      fechaInicio: '21/09',
      fechaFin: '09/10',
      tipo: 'Intercambio',
      recibida: true,
      devuelta: true,
      recordatorio: false,
    },
    {
      id: 2,
      imagenRecibida: 'assets/conjunto.png',
      tipo: 'Préstamo',
      fechaInicio: '12/11',
      fechaFin: '16/11',
      devuelta: false,
      recordatorio: false,
    }
  ];

  estilosDisponibles = signal<Estilo[]>([]);
  estilosSeleccionados = signal<number[]>([]);

  cargandoEstilos = signal(false);
  guardandoEstilos = signal(false);
  errorEstilos = signal('');

  constructor(private router: Router) {
    addIcons({ locationOutline, star, settingsOutline, notificationsOutline });
  }

  get hayRecordatorios() {
    return this.tusPrendasTemporales.some(
      prenda => prenda.recordatorio
    );
  }

  abrirRecordatorio(prenda: any) {
    if (prenda.recordatorio) {
      this.router.navigate(['/tabs/recordatorios']);
    } else {
      prenda.recordatorio = true;
    }
  }

  ionViewWillEnter() {
    this.cargarPerfil();
  }

  cargarPerfil() {
    this.cargando.set(true);
    this.errorPerfil.set('');
    this.datosPerfil.set(null);

    this.perfilService.obtenerMiPerfil().subscribe({
      next: perfil => {
        this.datosPerfil.set(perfil);
        this.cargando.set(false);
      },
      error: () => {
        this.errorPerfil.set('No se ha podido cargar el perfil');
        this.cargando.set(false);
      }
    });
  }

  get tallasPerfil(): string[] {
    const perfil = this.datosPerfil();

    if (!perfil) {
      return [];
    }

    return [
      `Zapatos - ${perfil.tallaZapatos}`,
      `Parte superior - ${perfil.tallaCamiseta}`,
      `Parte inferior - ${perfil.tallaPantalon}`
    ];
  }

  modificarTallas() {
    const perfil = this.datosPerfil();

    if (!perfil) {
      return;
    }

    this.tallasEdicion = {
      tallaZapatos: `T${perfil.tallaZapatos}`,
      tallaPantalon: `T${perfil.tallaPantalon}`,
      tallaCamiseta: perfil.tallaCamiseta
    };

    this.errorTallas.set('');
    this.editandoTallas = true;
  }

  guardarTallas() {
    if (this.guardandoTallas()) {
      return;
    }

    this.guardandoTallas.set(true);
    this.errorTallas.set('');

    this.perfilService.modificarMiPerfil(this.tallasEdicion).subscribe({
      next: () => {
        this.editandoTallas = false;
        this.guardandoTallas.set(false);
        this.cargarPerfil();
      },
      error: () => {
        this.errorTallas.set('No se han podido guardar las tallas');
        this.guardandoTallas.set(false);
      }
    });
  }

  modificarEstilos() {
    const perfil = this.datosPerfil();

    if (!perfil) {
      return;
    }

    this.editandoEstilos = true;
    this.cargandoEstilos.set(true);
    this.errorEstilos.set('');

    this.estiloService.listarEstilos().subscribe({
      next: estilos => {
        this.estilosDisponibles.set(estilos);

        this.estilosSeleccionados.set(
          estilos.filter(estilo => perfil.estilos.includes(estilo.nombre)).map(estilo => estilo.idEstilo)
        );
        this.cargandoEstilos.set(false);
      },
      error: () => {
        this.errorEstilos.set('No se han podido cargar los estilos');
        this.cargandoEstilos.set(false);
      }
    });
  }

  anadirEstilo(idEstilo: number) {
    if (this.estilosSeleccionados().includes(idEstilo)) {
      return;
    }

    if (this.estilosSeleccionados().length >= 5) {
      this.errorEstilos.set('Puedes seleccionar un máximo de 5 estilos');
      return;
    }

    this.estilosSeleccionados.update(estilos => [...estilos, idEstilo]);
    this.errorEstilos.set('');
  }

  quitarEstilo(idEstilo: number) {
    this.estilosSeleccionados.update(estilos => estilos.filter(id => id !== idEstilo));
    this.errorEstilos.set('');
  }

  guardarEstilos() {
    if (this.guardandoEstilos() || this.cargandoEstilos()) {
      return;
    }

    if (this.estilosSeleccionados().length === 0) {
      this.errorEstilos.set('Debes seleccionar al menos un estilo');
      return;
    }

    this.guardandoEstilos.set(true);
    this.errorEstilos.set('');

    this.perfilService.modificarMiPerfil({
      idEstilos: this.estilosSeleccionados()
    }).subscribe({
      next: () => {
        this.editandoEstilos = false;
        this.guardandoEstilos.set(false);
        this.cargarPerfil();
      },
      error: () => {
        this.errorEstilos.set('No se han podido guardar los estilos');
        this.guardandoEstilos.set(false);
      }
    });
  }
}
