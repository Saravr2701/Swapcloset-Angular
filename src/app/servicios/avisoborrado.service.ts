import { inject, Injectable } from '@angular/core';
import { ModalController } from '@ionic/angular';
import { AvisoborradoComponent } from '../componentes/avisoborrado/avisoborrado.component';

@Injectable({ providedIn: 'root' })
export class AvisoborradoService {

  private modalController = inject(ModalController);

  async mostrarAviso(idPrenda: number): Promise<boolean> {

    const modal = await this.modalController.create({
      component: AvisoborradoComponent,
      componentProps: { idPrenda },
      cssClass: 'aviso-borrado',
      backdropDismiss: false
    });

    await modal.present();

    const { role } = await modal.onDidDismiss();

    return role === 'borrado';
  }
}
