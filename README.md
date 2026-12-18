# Francisco di Rago — sitio del asesor

Sitio estático (`index.html`) con el catálogo de propiedades **sincronizado en vivo
con CENTURY 21 Argentina**. No hay que tocar el HTML cuando Francisco publica o
da de baja una propiedad: aparece y desaparece sola.

## Cómo funciona el catálogo

CENTURY 21 no publica una API documentada. Desde que cambiaron su web (segunda
mitad de 2026, plataforma Urbanube) el `?json=1` de antes ya no existe, y usamos
lo mismo que consume su buscador nuevo:

- **Listado**: `GET https://century21.com.ar/api/search?org_id=<oficina>&limit=100&page=N`.
  No hay filtro por asesor: se trae la oficina entera (unos 650 avisos, 7 páginas)
  y se filtra por el `user_id` de Francisco. Pide la cookie de visitante anónimo
  que el sitio entrega al entrar; sin ella responde `500`.
- **Ficha**: la página de la propiedad con el header `RSC: 1`, que devuelve los
  datos en texto. De ahí salen todas las fotos, la descripción y los amenities.

El navegador no puede leer esas respuestas desde otro dominio, así que el sitio
las consume a través de dos funciones serverless:

| Ruta | Qué devuelve | Caché |
|---|---|---|
| `GET /api/propiedades` | Listado normalizado de sus propiedades publicadas, con hasta 8 fotos por aviso, más `destacadas` (4 para el hero) | 10 min + 24 h `stale-while-revalidate` |
| `GET /api/propiedad?id=347419` | Ficha completa: todas las fotos, descripción real y amenities. Se pide sólo al abrir la galería | 1 h + 24 h `stale-while-revalidate` |

Las fotos salen del CDN nuevo (`*.c21arg.urbanube.com`), que permite hotlinking.

**Cuidado con los datos crudos**: el buscador manda también comisiones, IDs de
clientes y el precio real de los avisos marcados como "consultar precio".
`normalizar()` copia sólo los campos elegidos; no devolver nunca el objeto entero.

**Límite de pedidos**: con unas 30 fichas seguidas, CENTURY 21 deja de
devolverlas por un rato. No bajar todas las fichas en un loop.

### Si la API falla

El front intenta en orden:

1. `/api/propiedades` (catálogo vivo)
2. `data/propiedades.json` (copia local de respaldo)
3. Cartel con link directo al listado en century21.com.ar

Así el sitio nunca queda con el catálogo vacío, incluso si se publica en un hosting
sin funciones serverless (GitHub Pages, Netlify estático, etc.).

## Diseño

Paleta de la marca (oro `#BEAF87`, negro `#212529`) con las formas redondeadas
del sitio nuevo de century21.com.ar. Tipografía: **Barlow**.

Todas las animaciones se desactivan con `prefers-reduced-motion`.

### Filtros con foto

"Buscá por tipo" y "Buscá por barrio" se arman solos con lo que haya publicado:
los cuatro barrios con más avisos van con foto y el resto como botones.
Tocar una tarjeta empieza una búsqueda nueva; para combinar filtros están el
buscador del hero y los controles del catálogo.

### Elegir las fotos del hero y de las tarjetas

Están en [`api/_portadas.js`](api/_portadas.js), elegidas a mano porque la
primera foto de muchos avisos es un plano o un flyer. Si una propiedad se da de
baja, su foto se reemplaza sola.

## Archivos

```
index.html                 sitio completo (HTML + CSS + JS, sin build)
img/                       logo (PNG con transparencia) y retrato
api/_c21.js                cliente y normalizador del feed de CENTURY 21
api/_portadas.js           fotos elegidas para el hero y los filtros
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

Editar `OFICINA_ID` y `ASESOR_ID` al principio de [`api/_c21.js`](api/_c21.js).

Para averiguarlos: entrar a century21.com.ar/search, buscar una propiedad del
asesor y abrir en el mismo navegador `century21.com.ar/api/search?q=<título>`.
En el aviso, `org_id` es la oficina y `user_id` el asesor.
