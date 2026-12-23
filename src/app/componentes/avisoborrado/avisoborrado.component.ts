import { Component, inject, Input } from '@angular/core';
import { IonIcon, ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { trashOutline } from 'ionicons/icons';
import { PrendaService } from '../../servicios/prenda.service';

@Component({
  selector: 'app-avisoborrado',
  templateUrl: './avisoborrado.component.html',
  styleUrls: ['./avisoborrado.component.scss'],
  standalone: true,
  imports: [IonIcon]
})
export class AvisoborradoComponent {

  @Input() idPrenda!: number;

  private modalController = inject(ModalController);
  private prendaService = inject(PrendaService);

  borrando = false;
  errorBorrado = '';

  constructor() {
    addIcons({ trashOutline });
  }

  cancelar() {
    if (!this.borrando) {
      this.modalController.dismiss(null, 'cancelar');
    }
  }

  borrar() {
    if (this.borrando) {
      return;
    }

    this.borrando = true;
    this.errorBorrado = '';

    this.prendaService.eliminarPrenda(this.idPrenda).subscribe({
      next: () => {
        this.modalController.dismiss(null, 'borrado');
      },
      error: error => {
        this.borrando = false;
        this.errorBorrado = error.error?.detail ||
          'No se ha podido borrar el anuncio';
      }
    });
  }
}
