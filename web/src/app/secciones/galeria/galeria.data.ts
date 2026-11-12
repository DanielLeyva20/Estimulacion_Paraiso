import { GarabatoFondo } from '../../shared/fondo-dibujado/fondo-dibujado.component';
import { NombreIcono } from '../../shared/icono/icono.component';
import { SiluetaFondo } from '../../shared/silueta/siluetas-fondo.component';
import { Foto } from '../espacios/espacios.data';

export type CategoriaGaleria = 'espacios' | 'juego' | 'lectura' | 'sensorial' | 'musica' | 'pintura' | 'talleres';
export type IdFiltro = CategoriaGaleria | 'todas';

/** El color de cada categoría vive en galeria.component.css ([data-categoria]); aquí solo su ícono. */
export interface FiltroGaleria {
  readonly id: IdFiltro;
  readonly nombre: string;
  readonly icono: NombreIcono;
}

export interface FotoGaleria extends Foto {
  readonly id: string;
  readonly titulo: string;
  readonly categoria: CategoriaGaleria;
  /** Ocupa dos columnas y dos filas en pantallas medianas y grandes. */
  readonly destacada?: boolean;
}

/**
 * Con "Todas" la grilla muestra las fotos de a tandas: cada "Ver más fotos" suma otra (si quedarían
 * menos de media tanda, entran todas).
 * El orden de FOTOS_GALERIA está calculado para que cada tanda llene la grilla sin huecos.
 */
export const FOTOS_POR_TANDA = 12;

export const FILTROS_GALERIA: readonly FiltroGaleria[] = [
  { id: 'todas', nombre: 'Todas', icono: 'corazon' },
  { id: 'espacios', nombre: 'Espacios', icono: 'casa' },
  { id: 'juego', nombre: 'Juego', icono: 'pelota' },
  { id: 'lectura', nombre: 'Lectura', icono: 'libro' },
  { id: 'sensorial', nombre: 'Sensorial', icono: 'mano' },
  { id: 'musica', nombre: 'Música', icono: 'musica' },
  { id: 'pintura', nombre: 'Pintura', icono: 'pincel' },
  { id: 'talleres', nombre: 'Talleres temáticos', icono: 'dinosaurio' }
];

/**
 * Fotos reales del centro (public/img_oficiales y public/Img_Lugar) y de sus talleres: dinosaurios
 * (public/img_tematicaDinosaurios), campesino (public/Img_Campesino) y pintura (public/img_pintura).
 * En "Todas" van intercaladas por categoría.
 */
export const FOTOS_GALERIA: readonly FotoGaleria[] = [
  {
    id: 'rincon-cocinita',
    titulo: 'Nuestra casita de juego',
    categoria: 'espacios',
    destacada: true,
    src: 'img/rincon-cocinita.webp',
    alt: 'Casita de madera con cocinita, microondas y frutería de juguete',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'campesino-cosecha',
    titulo: 'Hora de cosechar',
    categoria: 'talleres',
    src: 'img/campesino-cosecha.webp',
    alt: 'Niña recogiendo verduras en una canasta en la chacra',
    ancho: 1204,
    alto: 1599
  },
  {
    id: 'sensorial-profesora',
    titulo: 'Aprender con las manos',
    categoria: 'sensorial',
    src: 'img/sensorial-profesora.webp',
    alt: 'Profesora acompañando a tres niños en la mesa sensorial',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'fruteria',
    titulo: 'A la frutería',
    categoria: 'juego',
    src: 'img/fruteria.webp',
    alt: 'Niño jugando con frutas de juguete en la frutería',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'dino-pared',
    titulo: 'La pared de los dinosaurios',
    categoria: 'talleres',
    src: 'img/dino-pared.webp',
    alt: 'Niños alcanzando la pared decorada con dinosaurios y hojas de selva',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'patio-carritos',
    titulo: 'Paseo en carrito',
    categoria: 'juego',
    src: 'img/patio-carritos.webp',
    alt: 'Dos niños empujando carritos de juguete por el patio',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'sensorial-manos',
    titulo: 'Manitos curiosas',
    categoria: 'sensorial',
    src: 'img/sensorial-manos.webp',
    alt: 'Manitos explorando la arena y los juguetes de la mesa sensorial',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'panel-sensorial',
    titulo: 'Paneles de actividades',
    categoria: 'espacios',
    src: 'img/panel-sensorial.webp',
    alt: 'Paneles de actividades en la pared sobre la mesa sensorial con arena y peluches',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'musica-instrumentos',
    titulo: 'Banda de Mi Paraíso',
    categoria: 'musica',
    src: 'img/musica-instrumentos.webp',
    alt: 'Niños sentados tocando instrumentos de juguete',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'aula-mesa-flor',
    titulo: 'Nuestra aula',
    categoria: 'espacios',
    destacada: true,
    src: 'img/aula-mesa-flor.webp',
    alt: 'Aula con mesa verde en forma de flor, sillitas de madera y piso de números de colores',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'cuento-peluche',
    titulo: 'Un cuento con mi peluche',
    categoria: 'lectura',
    src: 'img/cuento-peluche.webp',
    alt: 'Niño leyendo un cuento abrazado a su peluche',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'rincon-lectura',
    titulo: 'Rincón de lectura',
    categoria: 'espacios',
    src: 'img/rincon-lectura.webp',
    alt: 'Rincón de lectura con cuentos en repisas y peluches sobre cojines',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'dino-excavar',
    titulo: 'Manos a la arena',
    categoria: 'talleres',
    src: 'img/dino-excavar.webp',
    alt: 'Niños excavando juntos en la mesa de dinosaurios',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'aula-panoramica',
    titulo: 'Un aula llena de color',
    categoria: 'espacios',
    src: 'img/aula-panoramica.webp',
    alt: 'Aula con la mesa verde, estantes de juguetes y sillitas de colores',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'pintura-profesora',
    titulo: 'Mira mis manos',
    categoria: 'pintura',
    src: 'img/pintura-profesora.webp',
    alt: 'Profesora y niña mostrando sus manos pintadas junto al caballete',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'rincon-psicomotor',
    titulo: 'Rincón de psicomotricidad',
    categoria: 'espacios',
    src: 'img/rincon-psicomotor.webp',
    alt: 'Bloques de espuma, rampa y colchonetas de colores para trepar y gatear',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'pintura-pincel',
    titulo: 'Pincel en mano',
    categoria: 'pintura',
    src: 'img/pintura-pincel.webp',
    alt: 'Niña dando pinceladas a su dibujo en el caballete',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'estante-colores',
    titulo: 'Materiales para crear',
    categoria: 'espacios',
    src: 'img/estante-colores.webp',
    alt: 'Repisa de colores con plumones, témperas y cuadernos para colorear',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'profesora-guia',
    titulo: 'Con su profesora',
    categoria: 'sensorial',
    src: 'img/profesora-guia.webp',
    alt: 'Profesora guiando a un grupo pequeño en la mesa sensorial',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'aula-mesitas',
    titulo: 'Mesitas de trabajo',
    categoria: 'espacios',
    src: 'img/aula-mesitas.webp',
    alt: 'Mesitas blancas con rompecabezas y sillitas de madera junto a la ventana',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'cocinita-barrer',
    titulo: 'Ayudantes en la cocinita',
    categoria: 'juego',
    src: 'img/cocinita-barrer.webp',
    alt: 'Dos niños jugando a barrer junto a la cocinita',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'dino-arena',
    titulo: 'Dinosaurios escondidos',
    categoria: 'talleres',
    src: 'img/dino-arena.webp',
    alt: 'Mesa sensorial con arena azul y dinosaurios de juguete',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'lectura-grupo',
    titulo: 'Hora del cuento',
    categoria: 'lectura',
    src: 'img/lectura-grupo.webp',
    alt: 'Niños sentados en el rincón de lectura mirando cuentos junto a sus peluches',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'campesino-chacra',
    titulo: 'Nuestra chacra',
    categoria: 'talleres',
    src: 'img/campesino-chacra.webp',
    alt: 'Patio convertido en chacra con surcos de tierra, cerca de madera y verduras',
    ancho: 1600,
    alto: 1204
  },
  {
    id: 'patio-trampolin',
    titulo: 'Nuestro patio',
    categoria: 'espacios',
    src: 'img/patio-trampolin.webp',
    alt: 'Patio con césped, trampolín con malla y resbaladera',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'dino-cartel',
    titulo: 'Bienvenidos, dinosaurios',
    categoria: 'talleres',
    src: 'img/dino-cartel.webp',
    alt: 'Casita decorada con un cartel de "Cuidado, dinosaurios" y un triceratops',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'estante-instrumentos',
    titulo: 'Instrumentos y juguetes',
    categoria: 'espacios',
    src: 'img/estante-instrumentos.webp',
    alt: 'Mueble con instrumentos musicales de juguete, rompecabezas y juegos de encaje',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'campesino-sembrar',
    titulo: 'A sembrar',
    categoria: 'talleres',
    src: 'img/campesino-sembrar.webp',
    alt: 'Niñas con vestimenta típica sembrando en la tierra con palitas',
    ancho: 1204,
    alto: 1599
  },
  {
    id: 'pintura-caballete',
    titulo: 'Su primer cuadro',
    categoria: 'pintura',
    src: 'img/pintura-caballete.webp',
    alt: 'Niña pintando con pincel en el caballete',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'sensorial-arena',
    titulo: 'Descubrir en la arena',
    categoria: 'sensorial',
    src: 'img/sensorial-arena.webp',
    alt: 'Niño explorando la arena de la mesa sensorial',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'lectura-cuentos',
    titulo: 'Cada uno con su cuento',
    categoria: 'lectura',
    src: 'img/lectura-cuentos.webp',
    alt: 'Niños mostrando sus cuentos en el rincón de lectura',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'pintura-estampar',
    titulo: 'Estampar con las manos',
    categoria: 'pintura',
    src: 'img/pintura-estampar.webp',
    alt: 'Niña estampando sus manos en el papel del caballete',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'mesa-sensorial',
    titulo: 'Rincón sensorial',
    categoria: 'espacios',
    src: 'img/mesa-sensorial.webp',
    alt: 'Mesa sensorial de madera con arena y juguetes bajo un panel de actividades',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'dino-huella',
    titulo: 'Tras la huella',
    categoria: 'talleres',
    src: 'img/dino-huella.webp',
    alt: 'Huella de dinosaurio pintada en el piso de goma',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'aula-ronda',
    titulo: 'Canciones en ronda',
    categoria: 'musica',
    src: 'img/aula-ronda.webp',
    alt: 'Profesora cantando y jugando con los niños sentados alrededor de la mesa',
    ancho: 1280,
    alto: 720
  },
  {
    id: 'aula-sillas',
    titulo: 'Sillitas de colores',
    categoria: 'espacios',
    src: 'img/aula-sillas.webp',
    alt: 'Sillitas de colores junto a la pared pintada con arcoíris, nubes y flores',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'campesino-grupo',
    titulo: 'Pequeños campesinos',
    categoria: 'talleres',
    destacada: true,
    src: 'img/campesino-grupo.webp',
    alt: 'Niños vestidos de campesinos junto a la cerca y las canastas de verduras',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'pintura-manos',
    titulo: '¡Lo hice yo!',
    categoria: 'pintura',
    src: 'img/pintura-manos.webp',
    alt: 'Niña sentada mostrando sus manitos pintadas',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'patio-pelotas',
    titulo: 'Piscina de pelotas',
    categoria: 'juego',
    src: 'img/patio-pelotas.webp',
    alt: 'Niña jugando en la piscina de pelotas',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'rincon-cuadros',
    titulo: 'Un rincón tranquilo',
    categoria: 'espacios',
    src: 'img/rincon-cuadros.webp',
    alt: 'Pared con nubes pintadas y cuadros de animalitos',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'patio-mecedora',
    titulo: 'A mecerse',
    categoria: 'juego',
    src: 'img/patio-mecedora.webp',
    alt: 'Niño balanceándose en una mecedora naranja en el patio',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'campesino-cocina',
    titulo: 'De la chacra a la mesa',
    categoria: 'talleres',
    src: 'img/campesino-cocina.webp',
    alt: 'Niña con sombrero sirviéndose papas, choclo y ensalada',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'estante-materiales',
    titulo: 'Todo a su alcance',
    categoria: 'espacios',
    src: 'img/estante-materiales.webp',
    alt: 'Estante con juguetes, cuentos y materiales ordenados en cajas de colores',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'campesino-huerto',
    titulo: 'Manos en la tierra',
    categoria: 'talleres',
    src: 'img/campesino-huerto.webp',
    alt: 'Niños plantando hojas en los surcos de tierra del huerto',
    ancho: 1600,
    alto: 1204
  },
  {
    id: 'musica-xilofono',
    titulo: 'Primeras notas',
    categoria: 'musica',
    src: 'img/musica-xilofono.webp',
    alt: 'Profesora acompañando a un niño mientras toca el xilófono',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'dino-mesa',
    titulo: 'Excavadores de dinosaurios',
    categoria: 'talleres',
    destacada: true,
    src: 'img/dino-mesa.webp',
    alt: 'Niños buscando dinosaurios en la arena durante el taller temático',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'musica-trompeta',
    titulo: 'Hacer música',
    categoria: 'musica',
    src: 'img/musica-trompeta.webp',
    alt: 'Niños sentados en colchonetas tocando trompetas y tambores de juguete',
    ancho: 1600,
    alto: 1200
  },
  {
    id: 'lockers-mochilas',
    titulo: 'Su lugar para la mochila',
    categoria: 'espacios',
    src: 'img/lockers-mochilas.webp',
    alt: 'Casilleros con las mochilas de los niños, junto a un árbol pintado en la pared',
    ancho: 1200,
    alto: 1600
  },
  {
    id: 'sensorial-grupo',
    titulo: 'Jugar juntos',
    categoria: 'sensorial',
    src: 'img/sensorial-grupo.webp',
    alt: 'Niños compartiendo juguetes alrededor de la mesa sensorial',
    ancho: 1600,
    alto: 1200
  }
];

/** Siluetas del fondo morado: estrellas, corazones y nubes, como recuerdos flotando. */
export const SILUETAS_GALERIA: readonly SiluetaFondo[] = [
  { forma: 'estrella', clases: 'top-[4%] left-[2%] w-10 -rotate-12 text-mostaza/50 md:w-14' },
  { forma: 'nube', clases: 'top-[2%] right-[6%] w-24 text-white/15 md:w-36' },
  { forma: 'corazon', clases: 'top-[42%] left-[1%] w-10 rotate-12 text-coral/40 max-md:hidden' },
  { forma: 'osito', clases: 'top-[55%] right-[1%] w-14 -rotate-6 text-white/10 max-md:hidden' },
  { forma: 'estrella', clases: 'bottom-[6%] right-[10%] w-8 rotate-12 text-turquesa/50' },
  { forma: 'nube', clases: 'bottom-[3%] left-[8%] w-28 text-white/10 max-md:hidden' }
];

/** Detalles a mano del fondo: estrellas y corazones sobre el morado. */
export const GARABATOS_GALERIA: readonly GarabatoFondo[] = [
  { forma: 'rayitos', clases: 'top-[4%] left-[44%] w-11 rotate-6 text-mostaza max-lg:hidden' },
  { forma: 'estrella-contorno', clases: 'top-[22%] left-[1%] w-8 -rotate-12 text-mostaza max-md:hidden' },
  { forma: 'corazon-contorno', clases: 'top-[48%] right-[1%] w-9 rotate-12 text-coral max-md:hidden' },
  { forma: 'estrella-contorno', clases: 'bottom-[4%] right-[8%] w-9 rotate-12 text-white' },
  { forma: 'estrella-contorno', clases: 'bottom-[30%] left-[1%] w-7 rotate-6 text-white/80 max-md:hidden' }
];
