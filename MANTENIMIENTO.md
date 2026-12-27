# Mantenimiento del sitio

HTML, CSS y JavaScript, sin framework ni compilación. Las cabeceras de seguridad y la caché están en `vercel.json`.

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
