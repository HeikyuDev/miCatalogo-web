# miCatalogo: sitio web

Sitio estático (HTML, CSS y JavaScript, sin compilación). Los videos están en `media/`.

## Publicar en Vercel

1. En esta carpeta: `npx vercel` (vista previa) y después `npx vercel --prod`. Preset: *Other*, sin comando de compilación.
2. En *Settings > Domains*, agregá tu dominio.
3. Si no es `micatalogo.website`, corré antes `node cambiar-dominio.mjs https://tu-dominio.com`.

El plan Hobby de Vercel es solo para uso personal o no comercial. Este sitio ofrece un servicio, así que corresponde el plan Pro u otro alojamiento de archivos estáticos.

## Google

Para verificar la marca, usá el dominio propio (no el de `vercel.app`) y cargá:

- Página principal: `https://micatalogo.website/`
- Privacidad: `https://micatalogo.website/privacidad`
- Condiciones: `https://micatalogo.website/terminos`

## Qué cambiar y dónde

- Textos, preguntas y contacto: `index.html`. El número de WhatsApp también está en `privacidad.html` y `terminos.html`.
- Correo de contacto: no está puesto. Se agrega en `index.html`, al lado del teléfono: `<a href="mailto:CORREO">CORREO</a>`.
- Colores: variables al principio de `css/sitio.css`.
- Videos: reemplazá el archivo en `media/` con el mismo nombre. Si cambian los capítulos, editá la lista `capitulos` de `index.html`.
- Fecha de `privacidad.html` y `terminos.html`: actualizala cuando cambie el texto.

Créditos de voz, música, fotos y mapas: `miCatalogo - videos/entrega/CREDITOS.txt`. Tipografía Bricolage Grotesque, SIL Open Font License 1.1.
