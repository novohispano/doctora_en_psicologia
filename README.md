# Sitio web de la Dra. Myrna Estela Rosas Uribe

Sitio de una sola página para la consulta de psicoterapia en línea de la Dra. Myrna Estela Rosas Uribe, Doctora en Psicología (UANL). Se publica en **https://www.doctoraenpsicologia.com** y reemplaza al sitio anterior hecho en Wix.

Es un sitio estático: archivos HTML y CSS escritos a mano y un poco de JavaScript. No hay paso de compilación ni dependencias que instalar. Lo que está en la carpeta `docs/` es exactamente lo que se publica.

## Estructura de carpetas

```
docs/                        Todo lo que se publica. GitHub Pages sirve esta carpeta tal cual.
  index.html                 Página principal: una sola página dividida en secciones.
  aviso-de-privacidad.html   Aviso de privacidad integral.
  404.html                   Página "no encontrada". GitHub Pages la muestra en cualquier dirección que no existe.
  css/site.css               Todos los estilos del sitio.
  js/site.js                 Barra fija "Agendar por WhatsApp" en teléfonos (se oculta cuando otro botón de agendar está en pantalla).
  js/ad-booking-message.js   Cambia el mensaje de WhatsApp cuando la visita llega del anuncio de Google (ver "Decisiones clave").
  fonts/                     Tipografía Newsreader y su licencia (OFL.txt).
  img/                       Retratos en AVIF y JPG, en varios tamaños, e imagen para compartir en redes (og-image.jpg).
  favicon*.png, favicon.ico, apple-touch-icon.png   Íconos del sitio.
  CNAME                      El dominio del sitio, para GitHub Pages.
  .nojekyll                  Archivo vacío: le dice a GitHub Pages que no procese el sitio con Jekyll; el HTML ya está listo.
  robots.txt, sitemap.xml    Para buscadores: permiten todo y listan las dos páginas reales.
  book-online/, blog/, blank*/, post/, service-page/   Redirecciones desde direcciones viejas de Wix (ver abajo).
```

Las secciones de `index.html` tienen estos `id`, útiles para enlazar a una parte de la página (por ejemplo `/#agenda`): `inicio`, `motivos`, `como-trabajo`, `formacion`, `preguntas`, `agenda`.

## Ver el sitio en tu computadora

Abre el sitio con un servidor local, no con doble clic en el archivo: varias rutas empiezan en la raíz del sitio (`/`) y solo funcionan así.

```
python3 -m http.server 8765 --bind 127.0.0.1 -d docs
```

Luego abre http://127.0.0.1:8765/ en el navegador.

**Si `python3` falla en macOS** con el mensaje "You have not agreed to the Xcode license agreements": ese es el Python del sistema, que depende de Xcode. Tienes dos salidas:

- Aceptar la licencia de Xcode: `sudo xcodebuild -license`.
- Usar otro Python. Por ejemplo, con pyenv funcionó así (cambia `3.12.6` por tu versión):

  ```
  ~/.pyenv/versions/3.12.6/bin/python3 -m http.server 8765 --bind 127.0.0.1 -d docs
  ```

Este servidor local tiene dos diferencias con GitHub Pages:

- No muestra `404.html` en direcciones que no existen. Para ver esa página, abre http://127.0.0.1:8765/404.html.
- Para probar la redirección con "ó" (`/post/cómo-…`), usa la forma codificada `c%C3%B3mo-…`, que es la que envían los navegadores. Si la "ó" llega sin codificar, este servidor no encuentra la carpeta.

## Precio en pesos o dólares según el país

Cada visitante ve **un solo precio**: quien está en México ve **$2,400 MXN + IVA**; quien está en cualquier otro país ve **$160 USD**.

Cómo funciona (el código y sus comentarios están en el `<head>` de `index.html`, en el bloque "Currency"):

1. Un script pequeño le pregunta a GeoJS (`get.geojs.io`) en qué país está el visitante, a partir de su dirección IP. Si la respuesta es `MX`, muestra pesos; con cualquier otro país, dólares.
2. Guarda el país en el navegador del visitante (`localStorage`, clave `country`) durante 7 días, para no preguntar en cada visita.
3. No pregunta, y muestra pesos, si el navegador envía Global Privacy Control (una señal de privacidad que el visitante activa). En ese caso también borra el país guardado.
4. Si GeoJS no responde en 1.5 segundos, o responde con un error, la página muestra pesos y ya no cambia. La petición se cancela a los 10 segundos; si la respuesta llega tarde, solo se guarda para la siguiente visita.
5. Mientras espera, los precios son invisibles pero conservan su espacio, así que nada en la página se mueve (ver la sección "Currency" de `css/site.css`).
6. Sin JavaScript, la página muestra pesos.

**Para cambiar un precio:** el precio aparece en 3 lugares de `index.html`: debajo del primer botón, en la pregunta "¿Qué incluye cada sesión?" y en "Agenda tu sesión". Cada lugar es un bloque `price-variants` con dos versiones: `data-price="mxn"` y `data-price="usd"`. Busca `data-price` y cambia las dos versiones en los 3 lugares. Deja el atributo `hidden` en las versiones en dólares: así, si el CSS no carga, solo se ven los pesos.

No pongas precios en el `<title>`, en la descripción, en las etiquetas `og:` ni en los datos estructurados (el bloque `application/ld+json`). Buscadores y apps de mensajería guardan esos textos, y además cada visitante ve un precio distinto.

Si cambias cómo funciona la consulta del país, actualiza también los dos avisos de privacidad (el corto, al pie de `index.html`, y `aviso-de-privacidad.html`): ambos describen esta consulta a GeoJS.

## Publicar en GitHub Pages

El sitio se publica desde la carpeta `docs/` de la rama `master` del repositorio `novohispano/doctora_en_psicologia`. Cada cambio que llega a `master` se publica solo; GitHub lo hace con un flujo de GitHub Actions, y sus errores se ven en la pestaña **Actions** del repositorio.

El cambio de Wix a GitHub Pages se hace una sola vez, en este orden. Algunos términos:

- **DNS:** el directorio que traduce `www.doctoraenpsicologia.com` a la dirección del servidor que muestra el sitio. Los registros DNS del dominio se editan en DNSimple.
- **TTL:** cuántos segundos guardan los equipos una respuesta del DNS antes de volver a preguntar. Con TTL 3600, un cambio tarda hasta 1 hora en llegar a todos; con TTL 300, unos 5 minutos.

### Antes del cambio

1. **Verifica el dominio en GitHub, antes que todo lo demás.** Así nadie más puede reclamar el dominio en GitHub Pages mientras haces el cambio. Hazlo desde la configuración de tu **perfil** de GitHub, no la del repositorio: Settings → Pages → **Add a domain**, escribe `doctoraenpsicologia.com`. GitHub te pide un registro TXT llamado `_github-pages-challenge-novohispano`, con un valor que te muestra ahí mismo. Agrégalo en DNSimple y pulsa **Verify**. Deja ese registro TXT para siempre: si lo borras, el dominio deja de estar verificado.
2. **Anota los registros actuales de Wix** en DNSimple. Sirven para volver a Wix si algo falla durante el cambio, y solo hasta que despubliques o borres el sitio de Wix (ver "Si algo falla durante el cambio"):
   - `A` en el dominio raíz (`@`) → `185.230.63.107`, TTL 3600.
   - `CNAME` `www` → `pointing.wixdns.net`, TTL 3600.
3. **Baja el TTL de esos dos registros a 300**, al menos 1 hora antes del cambio. Así, el cambio y una posible vuelta atrás tardan unos 5 minutos.
4. **Fusiona a `master` la rama que tiene la carpeta `docs/`.** GitHub Pages publica desde `master`; antes de la fusión, ahí no está el sitio nuevo.
5. **Elige una hora tranquila y pausa Google Ads durante el cambio.** Wix envía HSTS, una cabecera que obliga al navegador a usar solo HTTPS en este dominio. Por eso, quien ya visitó el sitio no podrá abrirlo hasta que GitHub emita el certificado HTTPS del sitio nuevo.

### El cambio

1. En GitHub, en el repositorio: **Settings → Pages**. En "Build and deployment", elige **Source: Deploy from a branch**, la rama `master` y la carpeta `/docs`. Guarda.
2. En la misma página, en "Custom domain", escribe `www.doctoraenpsicologia.com` y guarda. El archivo `docs/CNAME` ya tiene ese dominio.
3. En DNSimple, borra los dos registros de Wix que anotaste: `A @` y `CNAME www`. No toques el TXT de verificación de GitHub (`_github-pages-challenge-novohispano`).
4. Agrega estos registros en DNSimple:

   | Tipo  | Nombre                       | Valor                   |
   |-------|------------------------------|-------------------------|
   | A     | (vacío: el dominio raíz)     | `185.199.108.153`       |
   | A     | (vacío)                      | `185.199.109.153`       |
   | A     | (vacío)                      | `185.199.110.153`       |
   | A     | (vacío)                      | `185.199.111.153`       |
   | AAAA  | (vacío)                      | `2606:50c0:8000::153`   |
   | AAAA  | (vacío)                      | `2606:50c0:8001::153`   |
   | AAAA  | (vacío)                      | `2606:50c0:8002::153`   |
   | AAAA  | (vacío)                      | `2606:50c0:8003::153`   |
   | CNAME | `www`                        | `novohispano.github.io` |

   Para el dominio raíz usa **o** los 4 registros A y los 4 AAAA de la tabla, **o** un solo registro **ALIAS** de DNSimple que apunte a `novohispano.github.io`. Nunca los dos a la vez. No uses registros comodín como `*.doctoraenpsicologia.com`: GitHub advierte que permiten que otra persona tome tu dominio.
5. Espera unos 5 minutos (el TTL de 300) y abre `www.doctoraenpsicologia.com`. Con los registros de la raíz y de `www`, GitHub redirige `doctoraenpsicologia.com` a `www.doctoraenpsicologia.com` sin que hagas nada más.

### Después del cambio

1. Cuando GitHub tenga el certificado HTTPS válido, marca **Enforce HTTPS** en Settings → Pages del repositorio. Esa opción puede tardar hasta 24 horas en aparecer.
2. En Google Search Console, sigue usando la misma propiedad: el dominio no cambia y `index.html` conserva la etiqueta de verificación (`google-site-verification`). En **Sitemaps**, envía `/sitemap.xml` y quita los sitemaps viejos de Wix.
3. En Google Ads, cambia las URL finales de los anuncios a las del sitio nuevo y reactívalos. El sitio nuevo no tiene etiqueta de conversión de Google Ads.
4. Cuando el sitio nuevo funcione, apaga Wix (ver "Apagar Wix").
5. Después de unos días sin problemas, sube el TTL de los registros otra vez a 3600.

### Si algo falla durante el cambio

Vuelve a Wix: en DNSimple, borra los registros de GitHub (los A y AAAA, o el ALIAS, de la raíz, y el `CNAME www`) y restaura los dos registros de Wix que anotaste: `A @ → 185.230.63.107` y `CNAME www → pointing.wixdns.net`. Con TTL 300, la vuelta tarda unos 5 minutos. Esto solo funciona mientras el sitio de Wix siga publicado.

### Apagar Wix

Apaga Wix solo cuando compruebes estas cinco cosas en el sitio nuevo:

- `https://www.doctoraenpsicologia.com` abre el sitio nuevo.
- `doctoraenpsicologia.com`, sin `www`, te lleva a `https://www.doctoraenpsicologia.com`.
- El navegador no muestra avisos de seguridad: el certificado HTTPS es válido.
- Un botón "Agendar por WhatsApp" abre el chat.
- Una dirección vieja funciona: `https://www.doctoraenpsicologia.com/book-online` te lleva a "Agenda tu sesión".

Luego, en Wix:

1. **Exporta lo que quieras conservar:** los contactos, los mensajes de los formularios, las reservas y el texto de los 3 artículos del blog (sirve para las páginas de cada técnica, fase 2). Wix descarga contactos, mensajes y reservas como CSV, un archivo de tabla que abre Excel. Estos archivos tienen datos personales de pacientes: guárdalos en un lugar privado y nunca en este repositorio, porque el repositorio es público.
2. **Despublica el sitio:** en el panel del sitio, **Settings → Website settings → Unpublish**. El sitio deja de verse en internet en ese momento, también en su dirección gratuita de Wix. Despublicar no cancela el plan.
3. **Cancela la renovación automática del plan Premium:** en tu cuenta de Wix, **Premium Subscriptions**, abre el menú del plan y elige **Cancel Plan**. El plan sigue activo hasta el final del periodo que ya pagaste.
4. **Borra el sitio cuando el plan termine.** Cancelar el plan no borra el sitio: si no lo despublicas, Wix lo deja en línea en una dirección gratuita de Wix, con anuncios, cuando el plan termina. Wix no deja mandar a la papelera un sitio que todavía tiene plan Premium, así que espera a que el plan termine y entonces mueve el sitio a la papelera (**Move to Trash**). Wix lo borra para siempre 90 días después. Revisa en Wix que el sitio quede en la papelera.

Nada de esto afecta al dominio: está registrado fuera de Wix y su DNS vive en DNSimple.

### Si algo falla cuando Wix ya no existe

Ya no hay sitio anterior al cual volver: hay que deshacer en `master` el cambio que causó la falla. En GitHub, abre el pull request de ese cambio y pulsa **Revert**; GitHub crea un pull request nuevo que lo deshace. Fusiónalo y GitHub Pages publica la versión anterior en unos minutos.

No reviertas la fusión que lanzó el sitio nuevo: quitaría la carpeta `docs/` de `master`, y GitHub Pages no tendría nada que publicar.

Documentación de GitHub:
- https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site
- https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/verifying-your-custom-domain-for-github-pages

## Direcciones viejas de Wix

El sitio de Wix publicaba estas direcciones en su sitemap, así que pueden estar en Google o en enlaces de otros sitios. Para que no lleven a una página de error, cada dirección vieja tiene su propia página en `docs/<dirección>/index.html`. Esa página manda al visitante, y a los buscadores, al lugar más parecido del sitio nuevo. Usa tres piezas, sin JavaScript: una etiqueta `<meta http-equiv="refresh">`, que redirige al instante; un `<link rel="canonical">`, que le dice a los buscadores cuál es la página buena; y un enlace visible, para navegadores que no siguen la redirección.

| Dirección vieja | Qué era en Wix | Va a |
|---|---|---|
| `/book-online` | Reservar en línea | `/#agenda` |
| `/service-page/cognitive-therapy-session` | Servicio "Cognitive Therapy Session" | `/#agenda` |
| `/blog` | Lista de artículos | `/#como-trabajo` |
| `/blank` | Plantilla de "Privacy Policy" sin llenar | `/aviso-de-privacidad.html` |
| `/blank-1` | Plantilla de "Accessibility Statement" sin llenar | `/` (inicio) |
| `/blank-2` | Plantilla de "Terms & Conditions" sin llenar | `/#agenda` (pago y cancelaciones) |
| `/blank-3` | Plantilla de "Refund Policy" sin llenar | `/#agenda` (política de cancelación) |
| `/post/mejora-tu-bienestar-con-la-terapia-breve-en-monterrey` | Artículo sobre Terapia Breve | `/#como-trabajo` |
| `/post/cómo-la-hipnosis-ericksoniana-puede-transformar-tu-vida-en-monterrey` | Artículo sobre Hipnosis Ericksoniana | `/#como-trabajo` |
| `/post/descubre-los-beneficios-de-la-terapia-cognitivo-conductual-en-monterrey` | Artículo sobre Terapia Cognitivo Conductual | `/#como-trabajo` |

La carpeta del artículo con "ó" se llama con la letra real (`cómo-…`). Wix la publicaba con «ó»; los navegadores la envían codificada (`c%C3%B3mo-…`), y el servidor la decodifica para encontrar la carpeta. En el servidor local funciona; después de publicar, comprueba que también funcione en GitHub Pages.

**Pendiente:** cuando existan las páginas de cada técnica (fase 2), cambia el destino de las tres redirecciones de `/post/` a la página de su técnica. En cada archivo hay que cambiar la misma dirección en tres lugares: el `refresh`, el `canonical` y el enlace.

## Decisiones clave

- **Solo en línea:** todas las sesiones son por videollamada en Zoom. La consulta tiene base en Monterrey, N. L.
- **Solo adultos:** atiende únicamente a mayores de edad, a personas, parejas y familias, en México y en el extranjero.
- **WhatsApp es el botón principal:** todos los botones "Agendar por WhatsApp" abren un chat con +52 81 1177 8185 y un mensaje ya escrito para preguntar antes de agendar. Los 4 botones de `index.html` y el de `404.html` usan el mismo enlace.
- **Mensaje para quien llega del anuncio:** en Google Ads, el anuncio debe apuntar a `https://www.doctoraenpsicologia.com/?origen=anuncio`. Con esa dirección, los 4 botones de `index.html` abren WhatsApp con «Hola, doctora. Vi su anuncio en Google y quisiera hacerle unas preguntas antes de agendar.», así la doctora sabe que la persona viene del anuncio. Sin `?origen=anuncio`, con otro valor o sin JavaScript, abren con el mensaje de siempre. No instala ningún rastreador: no guarda nada en el navegador, no usa cookies, no hace peticiones y no lee los parámetros que Google agrega (como `gclid`). Por eso, si la persona sale de la página y vuelve sin `?origen=anuncio`, recibe el mensaje normal. El código está en `js/ad-booking-message.js`.
- **Precios:** $2,400 MXN + IVA en México; $160 USD en otros países. Sesiones de 75 minutos, con factura.
- **Cancelaciones:** con al menos 48 horas de anticipación; si se cancela con menos tiempo, se cobra la sesión completa.
- **Respuesta:** en 24 horas o menos.
- **Horario de consulta:** martes a viernes, de 12:00 a 15:00 y de 17:00 a 20:00 (hora del centro de México).
- **Pago:** por transferencia bancaria, hasta 2 horas antes de la sesión.

Otras reglas que el código ya respeta:

- Los datos estructurados de `index.html` (el bloque `application/ld+json`, que leen los buscadores) no llevan domicilio, precio ni reseñas, y solo dicen lo que ya se ve en la página.
- El sitio no usa analítica ni cookies. La única petición a un tercero es la consulta del país a GeoJS, y solo la hace `index.html`.
- `index.html` lleva la etiqueta `google-site-verification` de Search Console. No la borres: sin ella, la propiedad de Search Console pierde la verificación.
- Las imágenes no llevan metadatos (EXIF, XMP ni IPTC: fecha de la foto, cámara, etiquetas de edición). Si agregas o reemplazas una imagen, quítale los metadatos antes de publicarla, por ejemplo con `exiftool -all= archivo`.
- El texto del aviso de privacidad se edita directamente en `aviso-de-privacidad.html`, entre `<!-- notice:start -->` y `<!-- notice:end -->`. Si lo cambias, actualiza la fecha de su última línea.

## Historia

Antes, este repositorio tenía un sitio hecho con Middleman. Se eliminó al pasar a GitHub Pages; sus archivos siguen en el historial de git.
