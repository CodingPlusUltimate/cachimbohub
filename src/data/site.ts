// Ajustes generales del sitio. Cuando el sitio se abra al público, cambia INDEXABLE a true.
export const INDEXABLE = false;
export const SITE_NAME = 'CachimboHub';
export const LEGAL_DATE = '28 de diciembre de 2026';
export const DISCLAIMER = 'CachimboHub es un proyecto independiente y no está afiliado a la Universidad de Lima.';

// Los datos de contacto no van escritos en el código: se leen de variables de entorno
// (en Cloudflare Pages: Settings > Variables and secrets). Mientras no existan, se ve un aviso.
export const CLAIMS_EMAIL = import.meta.env.PUBLIC_CLAIMS_EMAIL || '[correo de reclamos por configurar]';
export const CLAIMS_PHONE = import.meta.env.PUBLIC_CLAIMS_PHONE || '[teléfono por configurar]';

export const FACULTADES = [
  'Arquitectura',
  'Ciencias Empresariales',
  'Comunicaciones',
  'Derecho',
  'Economía',
  'Ingeniería',
  'Psicología',
];
