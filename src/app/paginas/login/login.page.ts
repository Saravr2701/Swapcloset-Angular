import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink, ActivatedRoute } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { AuthService } from '../../servicios/auth.service';
import { LoginRequest } from '../../modelos/auth';

import {
  IonContent,
  IonIcon
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { logoApple, logoGoogle } from 'ionicons/icons';

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
  standalone: true,
  imports: [
    IonContent,
    IonIcon,
    RouterLink,
    FormsModule
  ]
})
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private route = inject(ActivatedRoute);

  datos: LoginRequest = {
    nombreUsu: '',
    contrasena: ''
  };

  error = signal('');
  entrando = signal(false);

  //Creamos una variable que solo va a poder adoptar un valor entre los tres posibles, la usamos en el html. El = '' indica su valor inicial
  pantalla: 'bienvenida' | 'iniciosesion' | 'registro' = 'bienvenida';

  constructor() {
    addIcons({ logoApple, logoGoogle });

    this.route.queryParamMap.subscribe(params => {
      const pantalla = params.get('pantalla');

      if (pantalla === 'iniciosesion' || pantalla === 'registro') {
        this.cambiarPantalla(pantalla);
      } else {
        this.cambiarPantalla('bienvenida');
      }
    });
  }

  //Funcion para cambiar la pantalla (la funcion cambia el valor en una nueva variable y luego pasa su valor a la variable del ts)
  cambiarPantalla(
    nuevaPantalla: 'bienvenida' | 'iniciosesion' | 'registro') {this.pantalla = nuevaPantalla;
  }

  entrar() {
    this.entrando.set(true);
    this.error.set('');

    this.authService.login(this.datos).subscribe({
      next: respuesta => {
        this.authService.guardarToken(respuesta.token);
        this.entrando.set(false);
        this.router.navigateByUrl('/tabs/iniciotodo', {replaceUrl: true});
      },
      error: () => {
        this.entrando.set(false);
        this.error.set('Usuario o contraseña incorrectos');
      }
    });
  }

  entrarComoInvitado() {
    this.authService.cerrarSesion();
    this.router.navigateByUrl('/tabs/iniciotodo', {
      replaceUrl: true
    });
  }
}
