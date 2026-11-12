import { NombreIcono } from '../../shared/icono/icono.component';
import { SiluetaFondo } from '../../shared/silueta/siluetas-fondo.component';

export interface Foto {
  readonly src: string;
  readonly alt: string;
  readonly ancho: number;
  readonly alto: number;
}

export interface DetalleEspacio {
  readonly texto: string;
  readonly icono: NombreIcono;
}

/** Clases de Tailwind con el color propio de cada espacio. */
export interface TemaEspacio {
  /** Fondo de la parcela girada detrás del visor. */
  readonly fondo: string;
  /** Anillo de la miniatura elegida. */
  readonly anillo: string;
  /** Fondo suave y color de los íconos de los detalles. */
  readonly icono: string;
}

export interface Espacio {
  readonly id: string;
  readonly nombre: string;
  readonly resumen: string;
  readonly detalles: readonly DetalleEspacio[];
  readonly tema: TemaEspacio;
  readonly fotos: readonly Foto[];
}

/** Los espacios reales del centro, con sus fotos (ver public/img_oficiales). */
export const ESPACIOS: readonly Espacio[] = [
  {
    id: 'rincones',
    nombre: 'Rincones de juego y lectura',
    resumen:
      'Una casita con cocina y frutería para jugar a cocinar y a comprar, y un rincón de lectura con cuentos y ' +
      'peluches para sentarse a mirar libros. Todo a su altura, para que exploren con libertad.',
    detalles: [
      { texto: 'Cocinita y frutería para el juego simbólico', icono: 'casa' },
      { texto: 'Rincón de lectura con cuentos y peluches', icono: 'libro' },
      { texto: 'Muebles y juguetes a la medida de los más pequeños', icono: 'bebe' },
      { texto: 'Un casillero para la mochila de cada niño', icono: 'corazon' }
    ],
    tema: { fondo: 'bg-coral', anillo: 'ring-coral', icono: 'bg-coral/20 text-coral-oscuro' },
    fotos: [
      {
        src: 'img/rincon-cocinita.webp',
        alt: 'Casita de madera con cocinita, microondas y frutería de juguete',
        ancho: 1600,
        alto: 1200
      },
      {
        src: 'img/rincon-lectura.webp',
        alt: 'Rincón de lectura con cuentos en repisas y peluches sobre cojines',
        ancho: 1600,
        alto: 1200
      },
      { src: 'img/fruteria.webp', alt: 'Niño jugando con frutas de juguete en la frutería', ancho: 1200, alto: 1600 }
    ]
  },
  {
    id: 'sensorial',
    nombre: 'Zona sensorial y aula',
    resumen:
      'Mesas sensoriales con arena y juguetes para descubrir con las manos, paneles de actividades en la pared y un ' +
      'aula con mesas y sillas a su medida, donde comparten actividades guiadas por sus profesoras.',
    detalles: [
      { texto: 'Mesas sensoriales con arena y texturas', icono: 'mano' },
      { texto: 'Paneles de actividades para manos curiosas', icono: 'pelota' },
      { texto: 'Aula con mesas y sillas a su altura', icono: 'grupo' },
      { texto: 'Actividades acompañadas por sus profesoras', icono: 'corazon' }
    ],
    tema: { fondo: 'bg-turquesa', anillo: 'ring-turquesa', icono: 'bg-turquesa/20 text-turquesa-oscuro' },
    fotos: [
      {
        src: 'img/mesa-sensorial.webp',
        alt: 'Mesa sensorial de madera con arena y juguetes bajo un panel de actividades',
        ancho: 1600,
        alto: 1200
      },
      {
        src: 'img/sensorial-profesora.webp',
        alt: 'Profesora acompañando a tres niños en la mesa sensorial',
        ancho: 1600,
        alto: 1200
      },
      {
        src: 'img/aula-grupo.webp',
        alt: 'Niños sentados alrededor de una mesa verde con su profesora',
        ancho: 1600,
        alto: 1200
      }
    ]
  },
  {
    id: 'patio',
    nombre: 'Patio de juegos',
    resumen:
      'Un patio con césped para moverse con seguridad: trampolín con malla, piscina de pelotas, resbaladera, ' +
      'mecedoras y carritos para empujar. Aquí corren, trepan y juegan juntos.',
    detalles: [
      { texto: 'Césped suave para jugar con seguridad', icono: 'hoja' },
      { texto: 'Trampolín con malla y piscina de pelotas', icono: 'pelota' },
      { texto: 'Resbaladera, mecedoras y carritos', icono: 'sol' },
      { texto: 'Movimiento y juego al aire libre', icono: 'grupo' }
    ],
    tema: { fondo: 'bg-mostaza', anillo: 'ring-mostaza', icono: 'bg-mostaza/25 text-mostaza-oscuro' },
    fotos: [
      {
        src: 'img/patio-trampolin.webp',
        alt: 'Patio con césped, trampolín con malla y resbaladera',
        ancho: 1600,
        alto: 1200
      },
      {
        src: 'img/patio-pelotas.webp',
        alt: 'Niña jugando en la piscina de pelotas dentro del trampolín',
        ancho: 1200,
        alto: 1600
      },
      {
        src: 'img/patio-carritos.webp',
        alt: 'Dos niños empujando carritos de juguete por el patio',
        ancho: 1200,
        alto: 1600
      }
    ]
  }
];

/** Siluetas del fondo, en los colores de la página porque esta sección va sobre crema. */
export const SILUETAS_ESPACIOS: readonly SiluetaFondo[] = [
  { forma: 'estrella', clases: 'top-[4%] right-[6%] w-12 rotate-12 text-mostaza/40 md:w-16' },
  { forma: 'nube', clases: 'top-[30%] left-[1%] w-20 text-turquesa/20 max-md:hidden' },
  { forma: 'bloque', clases: 'top-[46%] right-[2%] w-12 -rotate-12 text-coral/25 md:w-14' },
  { forma: 'osito', clases: 'bottom-[22%] left-[2%] w-14 rotate-6 text-azul/15 md:w-16' },
  { forma: 'corazon', clases: 'right-[44%] bottom-[4%] w-10 -rotate-6 text-coral/25 max-md:hidden' }
];
