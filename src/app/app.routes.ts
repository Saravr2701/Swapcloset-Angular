import { Routes } from '@angular/router';
import { authGuard } from './guards/auth.guard';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'login', // Al entrar a la app va al Login
    pathMatch: 'full',
  },
  {
    path: 'login',
    loadComponent: () => import('./paginas/login/login.page').then((m) => m.LoginPage),
  },
  {
    path: 'tabs',
    loadComponent: () => import('./paginas/barranav/barranav.page').then((m) => m.BarranavPage),
    children: [
      {
        path: '',
        redirectTo: 'iniciotodo',
        pathMatch: 'full',
      },
      {
        path: 'login',
        loadComponent: () => import('./paginas/login/login.page').then((m) => m.LoginPage),
      },
      {
        path: 'perfil',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/perfil/perfil.page').then(m => m.PerfilPage)
      },
      {
        path: 'iniciotodo',
        loadComponent: () => import('./paginas/iniciotodo/iniciotodo.page').then( m => m.IniciotodoPage)
      },
      {
        path: 'inicioformal',
        loadComponent: () => import('./paginas/inicioformal/inicioformal.page').then( m => m.InicioformalPage)
      },
      {
        path: 'iniciocasual',
        loadComponent: () => import('./paginas/iniciocasual/iniciocasual.page').then( m => m.IniciocasualPage)
      },
      {
        path: 'inicioaccesorios',
        loadComponent: () => import('./paginas/inicioaccesorios/inicioaccesorios.page').then( m => m.InicioaccesoriosPage)
      },
      {
        path: 'chats',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/chats/chats.page').then(m => m.ChatsPage)
      },
      {
        path: 'conversacion/:id',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/conversacion/conversacion.page').then( m => m.ConversacionPage)
      },
      {
        path: 'anadirprendas',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/anadirprendas/anadirprendas.page').then( m => m.AnadirprendasPage)
      },
      {
        path: 'barranav',
        loadComponent: () => import('./paginas/barranav/barranav.page').then(m => m.BarranavPage)
      },
      {
        path: 'ajustes',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/ajustes/ajustes.page').then( m => m.AjustesPage)
      },
      {
        path: 'informe',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/informe/informe.page').then(m => m.InformePage)
      },
      {
        path: 'recordatorios',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/recordatorios/recordatorios.page').then( m => m.RecordatoriosPage)
      },
      {
        path: 'iniciocalzado',
        loadComponent: () => import('./paginas/iniciocalzado/iniciocalzado.page').then( m => m.IniciocalzadoPage)
      },
      {
        path: 'iniciodeportivo',
        loadComponent: () => import('./paginas/iniciodeportivo/iniciodeportivo.page').then( m => m.IniciodeportivoPage)
      },
      {
        path: 'publicado',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/publicado/publicado.page').then( m => m.PublicadoPage)
      },
      {
        path: 'detalleprenda/:id',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/detalleprenda/detalleprenda.page').then(m => m.DetalleprendaPage)
      },
      {
        path: 'solicitarprenda/:id',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/solicitarprenda/solicitarprenda.page').then(m => m.SolicitarprendaPage)
      },
      {
        path: 'tarjetaseditarprendas/:id',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/tarjetaseditarprendas/tarjetaseditarprendas.page').then(m => m.TarjetaseditarprendasPage)
      },
      {
        path: 'perfilusuarios/:id',
        canActivate: [authGuard],
        loadComponent: () => import('./paginas/perfilusuarios/perfilusuarios.page').then( m => m.PerfilusuariosPage)
      },
    ]
  },
  {
    path: 'conversacion',
    canActivate: [authGuard],
    loadComponent: () => import('./paginas/conversacion/conversacion.page').then( m => m.ConversacionPage)
  },
  {
    path: 'recordatorios',
    canActivate: [authGuard],
    loadComponent: () => import('./paginas/recordatorios/recordatorios.page').then( m => m.RecordatoriosPage)
  },
  {
    path: 'pantallaexito',
    canActivate: [authGuard],
    loadComponent: () => import('./paginas/pantallaexito/pantallaexito.page').then( m => m.PantallaexitoPage)
  },
  {
    path: 'rutaerronea',
    loadComponent: () => import('./paginas/rutaerronea/rutaerronea.page').then( m => m.RutaerroneaPage)
  },
  {
    path: '**',
    redirectTo: 'rutaerronea', // Al introducir una ruta erronea va a la pagina de error
    pathMatch: 'full',
  },
];
