import { Component, inject } from '@angular/core';
import { IonIcon, ModalController } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { checkmarkOutline, closeOutline } from 'ionicons/icons';

@Component({
  selector: 'app-publicado',
  templateUrl: './publicado.component.html',
  styleUrls: ['./publicado.component.scss'],
  standalone: true,
  imports: [IonIcon]
})
export class PublicadoComponent {

  private modalController = inject(ModalController);

  constructor() {
    addIcons({ checkmarkOutline, closeOutline });
  }

  cerrar() {
    this.modalController.dismiss();
  }

  volverInicio() {
    this.modalController.dismiss(null, 'inicio');
  }

  anadirOtra() {
    this.modalController.dismiss(null, 'otra');
  }
}
