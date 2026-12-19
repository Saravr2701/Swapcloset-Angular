export interface DetallesUsuarioPrenda {
  idUsuario: number;
  nombreUsuario: string;
  ubicacion: string | null;
  reputacion: number | null;
  numeroResenas: number;
}

export interface DetallePrenda {
  idPrenda: number;
  titulo: string;
  descripcion: string;
  marca: string | null;
  talla: string | null;
  estado: string;
  condicion: string;
  color: string;
  categoria: string;
  permiteIntercambio: boolean;
  permitePrestamo: boolean;
  fotos: string[];
  usuario: DetallesUsuarioPrenda;
}
