# CachimboHub – etapa 1: base del sitio

Sitio estático hecho con Astro. Sin base de datos ni cuentas todavía (etapa 2).

## Qué incluye
Inicio, Cursos (25) y página de cada curso (vacía), Comunidad / Subir / Pedir (aviso "se abre en la siguiente etapa"),
Ingresar y Crear cuenta (formularios desactivados), Términos, Privacidad, Reglas, Reclamos y página 404.
Diseño responsive (móvil y escritorio en el mismo código), tipografías propias (sin llamadas a Google),
cabeceras de seguridad y CSP en `public/_headers`.

## Antes de abrirlo al público
1. En `src/data/site.ts`, cambiar `INDEXABLE` a `true` y en `public/robots.txt` quitar `Disallow: /`.
2. Escribir el correo y teléfono de Reclamos como variables `PUBLIC_CLAIMS_EMAIL` y `PUBLIC_CLAIMS_PHONE`
   (Cloudflare Pages > tu proyecto > Settings > Variables). No escribirlos en el código.
3. Revisar los textos legales con un abogado.

## Comandos (solo si lo corres en tu computadora)
npm install · npm run dev · npm run build (genera la carpeta dist)

## Publicar en Cloudflare Pages (subida directa)
Cloudflare > Workers & Pages > Create > Pages > Upload assets > subir la carpeta/zip `dist`.
Luego, en el proyecto: Custom domains > Set up a domain > cachimbohub.com.
