import { Tono } from '../../core/tonos';
import { GarabatoFondo } from '../../shared/fondo-dibujado/fondo-dibujado.component';
import { NombreIcono } from '../../shared/icono/icono.component';
import { SiluetaFondo } from '../../shared/silueta/siluetas-fondo.component';
import { Foto } from '../espacios/espacios.data';

export interface TemaTaller {
  readonly id: string;
  readonly nombre: string;
  readonly icono: NombreIcono;
  readonly tono: Tono;
  /** Foto que aparece en la vista previa cuando este es el último tema elegido. */
  readonly foto: Foto;
}

export type IdModalidad = 'individual' | 'grupo' | 'familia';

export interface ModalidadTaller {
  readonly id: IdModalidad;
  readonly nombre: string;
  readonly detalle: string;
  readonly icono: NombreIcono;
  readonly tono: Tono;
}

export interface PasoCoordinacion {
  readonly titulo: string;
  readonly texto: string;
  /** Foto de referencia que aparece al pasar el mouse sobre el paso. */
  readonly foto: Foto;
}

export const TEMAS_TALLER: readonly TemaTaller[] = [
  {
    id: 'estimulacion',
    tono: 'coral',
    nombre: 'Estimulación',
    icono: 'bebe',
    foto: {
      src: 'img/sensorial-nino.webp',
      alt: 'Niño buscando juguetes escondidos en la arena',
      ancho: 1600,
      alto: 1200
    }
  },
  {
    id: 'arte',
    tono: 'mostaza',
    nombre: 'Arte y texturas',
    icono: 'pincel',
    foto: {
      src: 'img/pintura-manos.webp',
      alt: 'Niña mostrando sus manitos pintadas en el taller de pintura',
      ancho: 1200,
      alto: 1600
    }
  },
  {
    id: 'musica',
    tono: 'morado',
    nombre: 'Música y movimiento',
    icono: 'musica',
    foto: {
      src: 'img/musica-instrumentos.webp',
      alt: 'Niños sentados tocando instrumentos de juguete',
      ancho: 1600,
      alto: 1200
    }
  },
  {
    id: 'cocina',
    tono: 'menta',
    nombre: 'Cocina sensorial',
    icono: 'mano',
    foto: {
      src: 'img/sensorial-manos.webp',
      alt: 'Manitos explorando la arena y los juguetes de la mesa sensorial',
      ancho: 1200,
      alto: 1600
    }
  },
  {
    id: 'lenguaje',
    tono: 'agua',
    nombre: 'Lenguaje y cuentos',
    icono: 'libro',
    foto: {
      src: 'img/cuento-peluche.webp',
      alt: 'Niño leyendo un cuento abrazado a su peluche',
      ancho: 1600,
      alto: 1200
    }
  },
  {
    id: 'psicomotricidad',
    tono: 'turquesa',
    nombre: 'Psicomotricidad',
    icono: 'pelota',
    foto: {
      src: 'img/patio-mecedora-azul.webp',
      alt: 'Niña balanceándose en una mecedora del patio',
      ancho: 1600,
      alto: 1200
    }
  }
];

/** Foto de la vista previa mientras aún no se elige ningún tema. */
export const FOTO_TALLER_INICIAL: Foto = {
  src: 'img/dino-mesa.webp',
  alt: 'Niños buscando dinosaurios en la arena durante el taller temático',
  ancho: 1600,
  alto: 1200
};

export const MODALIDADES_TALLER: readonly ModalidadTaller[] = [
  { id: 'individual', nombre: 'Individual', detalle: 'Solo tu hijo y su profesora', icono: 'bebe', tono: 'turquesa' },
  { id: 'grupo', nombre: 'Grupo pequeño', detalle: 'Con otros niños de su edad', icono: 'grupo', tono: 'mostaza' },
  { id: 'familia', nombre: 'Con mamá o papá', detalle: 'Aprenden juntos', icono: 'familia', tono: 'coral' }
];

export const MODALIDAD_PREDETERMINADA: IdModalidad = 'individual';

export const PASOS_COORDINACION: readonly PasoCoordinacion[] = [
  {
    titulo: 'Nos cuentas sobre tu hijo',
    texto: 'Su edad, lo que le encanta y lo que te gustaría reforzar.',
    foto: {
      src: 'img/musica-xilofono.webp',
      alt: 'Profesora acompañando a un niño mientras toca el xilófono',
      ancho: 1200,
      alto: 1600
    }
  },
  {
    titulo: 'Te proponemos un plan',
    texto: 'Temas, número de sesiones, horario y modalidad pensados para él o ella.',
    foto: {
      src: 'img/profesora-guia.webp',
      alt: 'Profesora guiando a un grupo pequeño en la mesa sensorial',
      ancho: 1600,
      alto: 1200
    }
  },
  {
    titulo: 'Empieza su taller',
    texto: 'Y te contamos cómo avanza para que también lo acompañes en casa.',
    foto: {
      src: 'img/sensorial-grupo.webp',
      alt: 'Niños jugando juntos durante su taller',
      ancho: 1600,
      alto: 1200
    }
  }
];

/** Siluetas del fondo, en los colores de la página porque esta sección va sobre crema. */
export const SILUETAS_TALLERES: readonly SiluetaFondo[] = [
  { forma: 'lapiz', clases: 'top-[4%] right-[5%] w-12 rotate-12 text-coral/30 md:w-16' },
  { forma: 'nota', clases: 'top-[36%] left-[1%] w-12 -rotate-6 text-morado/20 max-md:hidden' },
  { forma: 'estrella', clases: 'top-[46%] right-[2%] w-10 rotate-12 text-mostaza/45 md:w-12' },
  { forma: 'bloque', clases: 'bottom-[6%] left-[3%] w-12 -rotate-12 text-turquesa/25 md:w-14' },
  { forma: 'nube', clases: 'right-[30%] bottom-[2%] w-24 text-azul/15 max-md:hidden' }
];

/** Detalles a mano del fondo, en coral y mostaza sobre el crema. */
export const GARABATOS_TALLERES: readonly GarabatoFondo[] = [
  { forma: 'rayitos', clases: 'top-[3%] left-[2%] w-11 -rotate-12 text-mostaza max-md:hidden' },
  { forma: 'estrella-contorno', clases: 'top-[30%] right-[2%] w-9 rotate-12 text-coral' },
  { forma: 'corazon-contorno', clases: 'top-[55%] left-[1%] w-9 -rotate-6 text-coral/70 max-md:hidden' },
  { forma: 'estrella-contorno', clases: 'bottom-[5%] left-[8%] w-8 rotate-6 text-mostaza' },
  { forma: 'estrella-contorno', clases: 'bottom-[30%] right-[1%] w-7 -rotate-12 text-mostaza max-md:hidden' }
];

/** Ambiente de cada taller temático: define su fondo y sus colores (ver taller-tematico.component.css). */
export type AmbienteTaller = 'selva' | 'chacra' | 'pintura';

/** Figuras del fondo de cada taller, dibujadas con máscaras CSS; el color sale de `text-*`. */
export type FormaAdorno = 'huella' | 'hoja' | 'sol' | 'zanahoria' | 'mancha' | 'gota';

export interface AdornoTaller {
  readonly forma: FormaAdorno;
  /** Posición, tamaño, giro y color (clases de Tailwind). */
  readonly clases: string;
}

/** Taller temático que el centro arma cada cierto tiempo; se muestran en un carrusel. */
export interface TallerTematico {
  readonly id: string;
  readonly ambiente: AmbienteTaller;
  readonly etiqueta: string;
  readonly nombre: string;
  readonly icono: NombreIcono;
  readonly descripcion: string;
  readonly actividades: readonly string[];
  /** Cuatro fotos verticales, como láminas pegadas. */
  readonly fotos: readonly Foto[];
  readonly adornos: readonly AdornoTaller[];
}

export const MENSAJE_TALLER_TEMATICO = 'Hola Mi Paraíso, quisiera saber cuándo es el próximo taller temático.';

/** Fotos originales en public/img_tematicaDinosaurios, public/Img_Campesino y public/img_pintura. */
export const TALLERES_TEMATICOS: readonly TallerTematico[] = [
  {
    id: 'dinosaurios',
    ambiente: 'selva',
    etiqueta: 'Taller temático',
    nombre: 'Dinosaurios',
    icono: 'dinosaurio',
    descripcion:
      'Mi Paraíso se llenó de dinosaurios: selva en las paredes, huellas en el piso y dinosaurios escondidos en ' +
      'la arena para descubrir.',
    actividades: [
      'Excavamos dinosaurios escondidos en la arena',
      'Convertimos el centro en una selva',
      'Jugamos a alcanzar los dinosaurios de la pared',
      'Seguimos huellas gigantes por el piso'
    ],
    fotos: [
      {
        src: 'img/dino-cartel.webp',
        alt: 'Casita decorada con un cartel de "Cuidado, dinosaurios" y un triceratops',
        ancho: 1200,
        alto: 1600
      },
      {
        src: 'img/dino-excavar.webp',
        alt: 'Niños excavando juntos en la mesa de dinosaurios',
        ancho: 1200,
        alto: 1600
      },
      {
        src: 'img/dino-pared.webp',
        alt: 'Niños alcanzando la pared decorada con dinosaurios y hojas de selva',
        ancho: 1200,
        alto: 1600
      },
      {
        src: 'img/dino-arena.webp',
        alt: 'Mesa sensorial con arena azul y dinosaurios de juguete',
        ancho: 1200,
        alto: 1600
      }
    ],
    adornos: [
      { forma: 'huella', clases: 'right-[38%] -bottom-5 w-28 -rotate-[18deg] text-white/10' },
      { forma: 'huella', clases: '-top-4 right-[6%] w-20 rotate-[24deg] text-white/10' },
      { forma: 'hoja', clases: '-top-6 -left-4 w-28 rotate-[130deg] text-pasto-claro/25' },
      { forma: 'hoja', clases: '-bottom-6 left-[30%] w-20 -rotate-12 text-pasto-claro/20 max-lg:hidden' }
    ]
  },
  {
    id: 'campesino',
    ambiente: 'chacra',
    etiqueta: 'Taller temático',
    nombre: 'Campesino',
    icono: 'hoja',
    descripcion:
      'Convertimos el centro en una chacra: los niños se vistieron de campesinos, sembraron en surcos de tierra, ' +
      'cosecharon verduras y probaron platos de nuestra tierra.',
    actividades: [
      'Sembramos en surcos de tierra de verdad',
      'Cosechamos verduras en canastas',
      'Nos vestimos de pequeños campesinos',
      'Probamos platos de nuestra tierra'
    ],
    fotos: [
      {
        src: 'img/campesino-sembrar.webp',
        alt: 'Niñas con vestimenta típica sembrando en la tierra con palitas',
        ancho: 1204,
        alto: 1599
      },
      {
        src: 'img/campesino-cosecha.webp',
        alt: 'Niña recogiendo verduras en una canasta en la chacra',
        ancho: 1204,
        alto: 1599
      },
      {
        src: 'img/campesino-huerto.webp',
        alt: 'Niños plantando hojas en los surcos de tierra del huerto',
        ancho: 1600,
        alto: 1204
      },
      {
        src: 'img/campesino-cocina.webp',
        alt: 'Niña con sombrero sirviéndose papas, choclo y ensalada',
        ancho: 1200,
        alto: 1600
      }
    ],
    adornos: [
      { forma: 'sol', clases: '-top-10 right-[4%] w-32 text-mostaza/35' },
      { forma: 'zanahoria', clases: '-bottom-3 left-[34%] w-16 rotate-[24deg] text-white/12 max-lg:hidden' },
      { forma: 'hoja', clases: '-top-5 -left-3 w-24 rotate-[140deg] text-pasto-claro/25' },
      { forma: 'zanahoria', clases: 'right-[2%] -bottom-4 w-14 -rotate-12 text-white/12' }
    ]
  },
  {
    id: 'pintura',
    ambiente: 'pintura',
    etiqueta: 'Taller de arte',
    nombre: 'Pintura',
    icono: 'pincel',
    descripcion:
      'Caballetes, pinceles y mucho color: cada niño pinta a su manera, explora con las manos y descubre texturas ' +
      'mientras su profesora lo acompaña.',
    actividades: [
      'Pintamos de pie en el caballete',
      'Exploramos el color con las manos',
      'Estampamos y descubrimos texturas',
      'Mostramos con orgullo nuestra obra'
    ],
    fotos: [
      {
        src: 'img/pintura-pincel.webp',
        alt: 'Niña dando pinceladas a su dibujo en el caballete',
        ancho: 1200,
        alto: 1600
      },
      { src: 'img/pintura-manos.webp', alt: 'Niña sentada mostrando sus manitos pintadas', ancho: 1200, alto: 1600 },
      {
        src: 'img/pintura-estampar.webp',
        alt: 'Niña estampando sus manos en el papel del caballete',
        ancho: 1200,
        alto: 1600
      },
      {
        src: 'img/pintura-profesora.webp',
        alt: 'Profesora y niña mostrando sus manos pintadas junto al caballete',
        ancho: 1200,
        alto: 1600
      }
    ],
    adornos: [
      { forma: 'mancha', clases: '-top-8 -left-6 w-32 rotate-12 text-coral/45' },
      { forma: 'mancha', clases: 'right-[36%] -bottom-8 w-24 -rotate-45 text-mostaza/40 max-lg:hidden' },
      { forma: 'gota', clases: 'top-[18%] left-[44%] w-5 text-turquesa/50 max-lg:hidden' },
      { forma: 'mancha', clases: '-top-6 right-[3%] w-20 rotate-[70deg] text-turquesa/40' },
      { forma: 'gota', clases: 'right-[2%] bottom-[12%] w-4 text-coral/60' }
    ]
  }
];
