import { Component, inject, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { IonHeader, IonToolbar, IonContent, IonIcon, IonSpinner } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { arrowBackOutline } from 'ionicons/icons';
import { InformeService } from '../../servicios/informe.service';
import { AuthService } from '../../servicios/auth.service';
import { Informe } from '../../modelos/informe';

@Component({
  selector: 'app-informe',
  templateUrl: './informe.page.html',
  styleUrls: ['./informe.page.scss'],
  standalone: true,
  imports: [
    FormsModule,
    RouterLink,
    IonHeader,
    IonToolbar,
    IonContent,
    IonIcon,
    IonSpinner
  ]
})

export class InformePage {
  private informeService = inject(InformeService);
  private authService = inject(AuthService);
  private router = inject(Router);

  desde = '';
  hasta = '';

  resultados = signal<Informe[]>([]);
  cargando = signal(false);
  consultado = signal(false);
  errorInforme = signal('');

  constructor() {
    addIcons({ arrowBackOutline });
  }

  ionViewWillEnter() {
    if (!this.authService.puedeGenerarInforme()) {
      this.resultados.set([]);
      this.router.navigate(['/tabs/iniciotodo'], {
        replaceUrl: true
      });
    }
  }

  generarInforme() {
    if (this.cargando() || !this.authService.puedeGenerarInforme()) {
      return;
    }

    this.errorInforme.set('');
    this.resultados.set([]);
    this.consultado.set(false);

    if (!this.desde || !this.hasta) {
      this.errorInforme.set('Debes seleccionar ambas fechas');
      return;
    }

    if (this.desde > this.hasta) {
      this.errorInforme.set(
        'La fecha de inicio no puede ser posterior a la fecha de fin'
      );
      return;
    }

    this.cargando.set(true);

    this.informeService.obtenerInforme(this.desde, this.hasta).subscribe({
      next: informe => {
        this.resultados.set(informe);
        this.consultado.set(true);
        this.cargando.set(false);
      },
      error: error => {
        this.errorInforme.set(error.error?.detail || 'No se ha podido generar el informe');
        this.cargando.set(false);
      }
    });
  }
}
