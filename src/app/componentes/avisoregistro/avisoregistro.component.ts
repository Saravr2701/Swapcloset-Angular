import {Component, inject} from '@angular/core';
import { addIcons } from 'ionicons';
import { closeOutline, personOutline } from 'ionicons/icons';
import {IonIcon, ModalController} from "@ionic/angular";

@Component({
  selector: 'app-avisoregistro',
  templateUrl: './avisoregistro.component.html',
  styleUrls: ['./avisoregistro.component.scss'],
  standalone: true,
  imports: [IonIcon]
})
export class AvisoregistroComponent {
  private modalController = inject(ModalController);

  constructor() {
    addIcons({ closeOutline, personOutline });
  }

  cerrar() {
    this.modalController.dismiss();
  }

  iniciarSesion() {
    this.modalController.dismiss(null, 'login');
  }

  registrarse() {
    this.modalController.dismiss(null, 'registro');
  }
}
