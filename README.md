# miCatalogo: sitio web

![miCatalogo](img/compartir.png)

Página de presentación de **miCatalogo**, una tienda online y sistema de gestión para negocios de comidas.

**En línea:** https://micatalogo-beryl.vercel.app

## Qué incluye

- Video de presentación (1:35) y recorrido completo (7:08) con capítulos y subtítulos.
- El camino de un pedido, las funciones del sistema y preguntas frecuentes.
- Contacto y desarrollador.
- Páginas de privacidad y términos.

Las capturas son del sistema real, con datos de demostración.

## Tecnología

HTML, CSS y JavaScript, sin framework ni compilación. No usa cookies, analítica ni recursos de terceros. Las cabeceras de seguridad y la caché están en `vercel.json`.

| Ruta | Contenido |
|---|---|
| `index.html` | Página principal |
| `privacidad.html`, `terminos.html`, `404.html` | Páginas legales y de error |
| `css/`, `js/`, `fuentes/` | Estilos, comportamiento y tipografía |
| `img/`, `media/` | Capturas, videos y subtítulos |

## Verlo en tu PC

```bash
python -m http.server 8090
```

Después abrí http://127.0.0.1:8090. Con este servidor, `/privacidad` y `/terminos` se abren agregando `.html`.

## Publicar

```bash
npx vercel --prod
```

Subir cambios a GitHub no actualiza el sitio: se publica con ese comando.

### Dominio

El dominio previsto es `micatalogo.website`. Se agrega en Vercel, en *Settings > Domains*. Si se usa otro, antes de publicar:

```bash
node cambiar-dominio.mjs https://otro-dominio.com
```

## Qué cambiar y dónde

- **Textos, preguntas y contacto:** `index.html`. El número de WhatsApp también está en `privacidad.html` y `terminos.html`.
- **Correo de contacto:** no está puesto. Se agrega en `index.html`, al lado del teléfono: `<a href="mailto:CORREO">CORREO</a>`.
- **Colores:** variables al principio de `css/sitio.css`.
- **Videos:** reemplazá el archivo en `media/` con el mismo nombre. Si cambian los capítulos, editá la lista `capitulos` de `index.html`.
- **Fecha de las páginas legales:** actualizala cuando cambie el texto.

## Verificación de Google

La marca se verifica con el dominio propio, no con el de `vercel.app`:

- Página principal: `https://micatalogo.website/`
- Privacidad: `https://micatalogo.website/privacidad`
- Condiciones: `https://micatalogo.website/terminos`

## Créditos

Voz, música, fotos y mapas: [CREDITOS.txt](CREDITOS.txt). Tipografía Bricolage Grotesque, SIL Open Font License 1.1.

Desarrollado por [Nahuel Thomas Pedernera Theisen](https://github.com/HeikyuDev).
