import { ChangeDetectionStrategy, Component, ElementRef, computed, signal, viewChild } from '@angular/core';
import { whatsappUrl } from '../../../core/contacto';
import { GarabatoComponent } from '../../../shared/garabato/garabato.component';
import { IconoComponent } from '../../../shared/icono/icono.component';
import { ImagenAdaptableDirective } from '../../../shared/imagen-adaptable/imagen-adaptable.directive';
import { RevelarDirective } from '../../../shared/revelar/revelar.directive';
import { MENSAJE_TALLER_TEMATICO, TALLERES_TEMATICOS } from '../talleres.data';

/**
 * Carrusel de talleres temáticos (dinosaurios, campesino, pintura…). Cada taller es una tarjeta con su
 * propio ambiente: fondo, colores y figuras. La pista usa scroll-snap, así que en el celular se desliza
 * con el dedo de forma nativa (y se asoma el siguiente); las pestañas y flechas solo la desplazan.
 * El taller activo se deduce del desplazamiento, sea cual sea la forma de moverse.
 */
@Component({
  selector: 'app-taller-tematico',
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [GarabatoComponent, IconoComponent, ImagenAdaptableDirective, RevelarDirective],
  templateUrl: './taller-tematico.component.html',
  styleUrl: './taller-tematico.component.css'
})
export class TallerTematicoComponent {
  readonly talleres = TALLERES_TEMATICOS;
  readonly whatsapp = whatsappUrl(MENSAJE_TALLER_TEMATICO);

  private readonly pista = viewChild.required<ElementRef<HTMLElement>>('pista');
  readonly indiceActivo = signal(0);
  readonly esPrimero = computed(() => this.indiceActivo() === 0);
  readonly esUltimo = computed(() => this.indiceActivo() === this.talleres.length - 1);

  irA(indice: number): void {
    const pista = this.pista().nativeElement;
    const diapositiva = pista.children[indice] as HTMLElement | undefined;
    if (!diapositiva) return;
    const sinMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    // Centrada, igual que el scroll-snap: en el celular deja asomar las vecinas.
    pista.scrollTo({
      left: diapositiva.offsetLeft - (pista.clientWidth - diapositiva.offsetWidth) / 2,
      behavior: sinMovimiento ? 'instant' : 'smooth'
    });
  }

  anterior(): void {
    this.irA(Math.max(0, this.indiceActivo() - 1));
  }

  siguiente(): void {
    this.irA(Math.min(this.talleres.length - 1, this.indiceActivo() + 1));
  }

  /** El taller activo es el que tiene el centro más cerca del centro de la pista. */
  alDesplazar(): void {
    const pista = this.pista().nativeElement;
    const centro = pista.scrollLeft + pista.clientWidth / 2;
    let masCercano = 0;
    let menorDistancia = Infinity;
    Array.from(pista.children as HTMLCollectionOf<HTMLElement>).forEach((diapositiva, indice) => {
      const distancia = Math.abs(diapositiva.offsetLeft + diapositiva.offsetWidth / 2 - centro);
      if (distancia < menorDistancia) {
        menorDistancia = distancia;
        masCercano = indice;
      }
    });
    this.indiceActivo.set(masCercano);
  }

  /** Flechas del teclado sobre las pestañas: pasan de taller sin tener que buscar los botones. */
  alPresionarTecla(evento: KeyboardEvent): void {
    if (evento.key === 'ArrowLeft') this.anterior();
    else if (evento.key === 'ArrowRight') this.siguiente();
    else return;
    evento.preventDefault();
  }
}
