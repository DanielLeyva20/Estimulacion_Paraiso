import { NombreIcono } from '../shared/icono/icono.component';

export interface RedSocial {
  readonly id: 'youtube' | 'facebook' | 'tiktok';
  readonly nombre: string;
  readonly icono: NombreIcono;
  readonly url: string;
}

/**
 * Redes oficiales de Mi Paraíso. Al sumar otra (por ejemplo Instagram, cuando exista su cuenta),
 * se agrega aquí con la URL de su perfil y también en `negocio.redesSociales` de sitio.config.json, para que
 * Google la asocie al centro.
 */
export const REDES_SOCIALES: readonly RedSocial[] = [
  { id: 'facebook', nombre: 'Facebook', icono: 'facebook', url: 'https://www.facebook.com/share/1LzRYz2S3p/' },
  { id: 'tiktok', nombre: 'TikTok', icono: 'tiktok', url: 'https://www.tiktok.com/@estimulacionparai' },
  { id: 'youtube', nombre: 'YouTube', icono: 'youtube', url: 'https://www.youtube.com/@EstimulacionParaiso' }
];
