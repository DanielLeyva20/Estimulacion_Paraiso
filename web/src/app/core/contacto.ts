export const WHATSAPP_NUMERO = '51996276838';
export const WHATSAPP_VISIBLE = '996 276 838';
export const UBICACION = 'Imperial, Cañete';

export interface Coordenadas {
  readonly latitud: number;
  readonly longitud: number;
}

/**
 * Local de Mi Paraíso: 2 de Mayo 256, Imperial 15701 (coordenadas de Google Maps). Si cambia, se actualizan
 * aquí y en sitio.config.json (direccion, latitud, longitud); el mapa y el botón "Cómo llegar" siguen solos.
 */
export const COORDENADAS_DEL_CENTRO: Coordenadas = { latitud: -13.0608796, longitud: -76.3541662 };
export const REFERENCIA_UBICACION = '2 de Mayo 256';

export function comoLlegarUrl({ latitud, longitud }: Coordenadas = COORDENADAS_DEL_CENTRO): string {
  return `https://www.google.com/maps/dir/?api=1&destination=${latitud},${longitud}`;
}

const MENSAJE_PREDETERMINADO = 'Hola Mi Paraíso, quisiera información para mi hijo/a.';

export function whatsappUrl(mensaje = MENSAJE_PREDETERMINADO): string {
  return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
}

export function telefonoUrl(): string {
  return `tel:+${WHATSAPP_NUMERO}`;
}
