import { inject, Service } from '@angular/core';
import { Router } from '@angular/router';
import { ModalController } from '@ionic/angular';
import { AvisoregistroComponent } from '../componentes/avisoregistro/avisoregistro.component';

@Service()
export class AvisoregistroService {
  private modalController = inject(ModalController);
  private router = inject(Router);

  async mostrarAviso() {

    const modal = await this.modalController.create({
      component: AvisoregistroComponent,
      cssClass: 'aviso-registro',
      backdropDismiss: true
    });

    await modal.present();

    const { role } = await modal.onDidDismiss();

    if (role === 'login') {
      this.router.navigate(['/login'], {
        queryParams: { pantalla: 'iniciosesion' }
      });
    }

    if (role === 'registro') {
      this.router.navigate(['/login'], {
        queryParams: { pantalla: 'registro' }
      });
    }
  }
}
