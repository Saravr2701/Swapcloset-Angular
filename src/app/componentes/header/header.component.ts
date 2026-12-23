import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { SALDO } from '../../datos/saldo';
import {IonHeader, IonToolbar, IonIcon} from '@ionic/angular';
import { AuthService } from '../../servicios/auth.service';
import { addIcons } from 'ionicons';
import { searchOutline, optionsOutline, settingsOutline } from 'ionicons/icons';

@Component({
  selector: 'app-header',
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.scss'],
  standalone: true,
  imports: [
    CommonModule,
    RouterLink,
    RouterLinkActive,
    IonHeader,
    IonToolbar,
    IonIcon
  ]
})
export class HeaderComponent {
  saldo = SALDO;

  //variable que usaremos para controlar si el filtro esta activo o no
  mostrarFiltros = false;

  //lista donde almacenamos todas las categorias existentes y donde debe llevar cada una
  categorias = [
    {
      nombre: 'Todo',
      ruta: '/tabs/iniciotodo'
    },
    {
      nombre: 'Formal',
      ruta: '/tabs/inicioformal'
    },
    {
      nombre: 'Casual',
      ruta: '/tabs/iniciocasual'
    },
    {
      nombre: 'Accesorios',
      ruta: '/tabs/inicioaccesorios'
    },
    {
      nombre: 'Calzado',
      ruta: '/tabs/iniciocalzado'
    },
    {
      nombre: 'Deportivo',
      ruta: '/tabs/iniciodeportivo'
    }
  ];

  constructor() {
    addIcons({ searchOutline, optionsOutline, settingsOutline });
  }

  private authService = inject(AuthService);

  get esAdministradorOModerador(): boolean {
    return this.authService.esAdministradorOModerador();
  }
}
