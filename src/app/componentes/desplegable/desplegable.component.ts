import { Component, Input, Output, EventEmitter, ElementRef, HostListener, inject } from '@angular/core';
import { IonIcon } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { chevronDownOutline, chevronUpOutline } from 'ionicons/icons';

@Component({
  selector: 'app-desplegable',
  templateUrl: './desplegable.component.html',
  styleUrls: ['./desplegable.component.scss'],
  standalone: true,
  imports: [IonIcon]
})
export class DesplegableComponent {
  private elemento = inject(ElementRef);

  @Input() opciones: { valor: string | number, nombre: string }[] = [];
  @Input() valor: string | number = '';
  @Input() placeholder = 'Selecciona...';

  @Output() valorChange = new EventEmitter<string | number>();

  abierto = false;

  constructor() {
    addIcons({ chevronDownOutline, chevronUpOutline });
  }

  alternar() {
    this.abierto = !this.abierto;
  }

  seleccionar(valor: string | number) {
    this.valor = valor;
    this.valorChange.emit(valor);
    this.abierto = false;
  }

  obtenerNombre(): string {
    return this.opciones.find(
      opcion => opcion.valor === this.valor
    )?.nombre ?? this.placeholder;
  }

  @HostListener('document:click', ['$event'])
  cerrarFuera(evento: MouseEvent) {
    if (!this.elemento.nativeElement.contains(evento.target)) {
      this.abierto = false;
    }
  }

  @HostListener('keydown.escape')
  cerrarConEscape() {
    this.abierto = false;
  }
}
