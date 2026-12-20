export interface Perfil {
  nombre: string;
  ubicacion: string | null;
  descripcion: string | null;
  tallaZapatos: number;
  tallaPantalon: number;
  tallaCamiseta: string;
  estilos: string[];
  reputacion: number | null;
  numeroResenas: number;
  prendas: PrendaPerfil[];
}

export interface PrendaPerfil {
  idPrenda: number;
  titulo: string;
  marca: string | null;
  talla: string | null;
  fotoPrincipal: string | null;
}

export interface ModificarPerfil {
  tallaZapatos?: string;
  tallaPantalon?: string;
  tallaCamiseta?: string;
  idEstilos?: number[];
}
