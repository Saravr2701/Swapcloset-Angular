import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthService } from '../servicios/auth.service';
import { AvisoregistroService } from '../servicios/avisoregistro.service';

export const authGuard: CanActivateFn = () => {

  const authService = inject(AuthService);
  const avisoregistroService = inject(AvisoregistroService);

  if (authService.logueado()) {
    return true;
  }

  avisoregistroService.mostrarAviso();

  return false;
};
