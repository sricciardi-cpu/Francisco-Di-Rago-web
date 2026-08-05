# Francisco di Rago — sitio del asesor

Sitio estático (`index.html`) con el catálogo de propiedades **sincronizado en vivo
con CENTURY 21 Argentina**. No hay que tocar el HTML cuando Francisco publica o
da de baja una propiedad: aparece y desaparece sola.

## Cómo funciona el catálogo

CENTURY 21 no publica una API documentada, pero su buscador (plataforma 21online)
devuelve JSON en cualquier ruta agregando `?json=1`. El asesor tiene un ID interno
propio, y filtrando por ese ID salen exactamente sus propiedades:

```
https://century21.com.ar/v/resultados/asesor_400-francisco-di-rago_local?json=1
```

`400` es el `idAsesoresDB` de Francisco en la oficina 11 (CENTURY 21 Espósito).
El texto que sigue al número es decorativo: el servidor sólo usa el ID.

**No se puede llamar desde el navegador**: el endpoint responde `500` si la request
trae header `Origin`, que es justamente lo que manda el browser en cualquier fetch
cross-origin. Por eso el sitio lo consume a través de dos funciones serverless:

| Ruta | Qué devuelve | Caché |
|---|---|---|
| `GET /api/propiedades` | Listado normalizado de todas sus propiedades activas, con hasta 10 fotos por aviso (399×299), más `destacadas` (4 casas con foto en 1200×900 para el hero) | 10 min + 24 h `stale-while-revalidate` |
| `GET /api/propiedad?id=363034` | Ficha completa: fotos en 1200×900, descripción real y amenities. Se pide sólo al abrir la galería | 1 h + 24 h `stale-while-revalidate` |

Las fotos salen del CDN de CENTURY 21 (`cdn.21online.lat`), que permite hotlinking.
Son las fotos originales del aviso — ya no hay capturas de pantalla.

### Si la API falla

El front intenta en orden:

1. `/api/propiedades` (catálogo vivo)
2. `data/propiedades.json` (copia local de respaldo)
3. Cartel con link directo al listado en century21.com.ar

Así el sitio nunca queda con el catálogo vacío, incluso si se publica en un hosting
sin funciones serverless (GitHub Pages, Netlify estático, etc.).

## Diseño

Paleta y tipografías tomadas del sitio oficial de la marca:

| Token | Valor | Uso |
|---|---|---|
| Relentless Gold | `#BEAF87` | acentos, botones, reglas |
| Oro profundo | `#847252` | oro sobre fondo claro (contraste AA) |
| Negro C21 | `#212529` | fondos oscuros, texto |
| Grises | `#3C3A3C` · `#808285` · `#E6E7E8` | cuerpo, bordes |

Tipografía: **Barlow Semi Condensed** para titulares (es una de las fuentes de
marca de CENTURY 21 y está en Google Fonts con licencia OFL) y **Barlow** para
texto corrido. Las otras dos fuentes de la marca, Typold y Oakes, son
propietarias y no se pueden usar acá.

Animaciones: pase de fotos con Ken Burns en el hero, paralaje del titular,
revelado por scroll, contadores y zoom en las tarjetas. Todo se desactiva con
`prefers-reduced-motion`.

## Archivos

```
index.html                 sitio completo (HTML + CSS + JS, sin build)
img/                       logo (PNG con transparencia) y retrato
api/_c21.js                cliente y normalizador del feed de CENTURY 21
api/propiedades.js         GET /api/propiedades
api/propiedad.js           GET /api/propiedad?id=
data/propiedades.json      copia de respaldo del catálogo
scripts/snapshot.mjs       regenera data/propiedades.json
vercel.json                cleanUrls + headers de caché y seguridad
```

## Tareas comunes

Regenerar la copia de respaldo (conviene antes de cada deploy):

```bash
node scripts/snapshot.mjs
```

Probar las funciones en local sin desplegar:

```bash
npx vercel dev
```

## Si cambia el asesor o la oficina

Editar las constantes al principio de [`api/_c21.js`](api/_c21.js):

```js
const ASESOR_ID = 400;
```

Para averiguar el ID de otro asesor: buscar una de sus propiedades en
century21.com.ar, abrir la ficha con `?json=1` y leer `entity.idAsesorExclusiva`.
