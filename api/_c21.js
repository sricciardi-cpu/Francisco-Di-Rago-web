/**
 * Cliente del catálogo público de CENTURY 21 Argentina.
 *
 * Desde la segunda mitad de 2026 century21.com.ar corre sobre otra plataforma
 * (Urbanube, una app Next.js). Las rutas viejas con `?json=1` ya no existen.
 * Ahora usamos lo mismo que consume su propio buscador:
 *
 *   - Listado: GET /api/search?org_id=<oficina>&limit=100&page=N
 *     Pide la sesión anónima que el sitio le da por cookie a cualquier
 *     visitante; sin ella responde 500. No hay filtro por asesor, así que se
 *     trae la oficina entera y se filtra por `user_id`.
 *   - Ficha: la página de la propiedad pedida con el header `RSC: 1`, que
 *     devuelve los datos de React en texto en vez del HTML.
 *
 * No es una API documentada: si vuelven a cambiar el sitio, se toca sólo este
 * archivo. Corre en el servidor (función serverless de Vercel) porque el
 * navegador no puede leer esas respuestas desde otro dominio.
 */

const BASE = 'https://century21.com.ar';

// Oficina CENTURY 21 Espósito (org_slug "11-esposito").
const OFICINA_ID = 'acb4d621-8940-11f0-a138-06485c1c2593';
const OFICINA_URL = `${BASE}/oficina/11-esposito`;

// Francisco di Rago (slug "francisco-dirago-400").
const ASESOR_ID = 'f9c7ccd2-c6da-4c8c-ac83-27dafbf5efae';

const POR_PAGINA = 100; // máximo que acepta el buscador
const MAX_PAGINAS = 30;
const FOTOS_EN_LISTADO = 8; // el listado recorta ahí; la ficha las trae todas

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const TIPO_LABEL = {
  casa: 'Casa',
  'casa-duplex': 'Casa dúplex',
  duplex: 'Dúplex',
  departamento: 'Departamento',
  ph: 'PH',
  terreno: 'Lote / Terreno',
  lote: 'Lote / Terreno',
  lote_residencial: 'Lote residencial',
  galpon: 'Galpón',
  local: 'Local',
  oficina: 'Oficina',
  quinta: 'Quinta',
  cabana: 'Cabaña',
  campo: 'Campo',
  edificio: 'Edificio',
  cochera: 'Cochera',
};

// Agrupación usada por los filtros de la web.
const GRUPO = {
  casa: 'casas',
  'casa-duplex': 'casas',
  duplex: 'casas',
  quinta: 'casas',
  cabana: 'casas',
  departamento: 'departamentos',
  ph: 'departamentos',
  terreno: 'lotes',
  lote: 'lotes',
  lote_residencial: 'lotes',
  campo: 'lotes',
  galpon: 'galpones',
  local: 'galpones',
  oficina: 'galpones',
  edificio: 'galpones',
};

// Mismas etiquetas que muestra century21.com.ar.
const ESTADO_LABEL = {
  reserved: 'Reservada',
  under_offer: 'En negociación',
};

async function pedir(path, headers = {}, method = 'GET') {
  const res = await fetch(`${BASE}${path}`, {
    method,
    signal: AbortSignal.timeout(12000),
    headers: { 'User-Agent': UA, 'Accept-Language': 'es-AR,es;q=0.9', ...headers },
  });
  if (!res.ok) throw new Error(`CENTURY 21 respondió ${res.status} en ${path}`);
  return res;
}

/**
 * Cookie de visitante anónimo (dura 24 h). Tiene que salir de una página
 * dinámica como /search: las estáticas (robots.txt, /contactanos) las cachea
 * CloudFront con la cookie incluida, y devuelven sesiones ya vencidas.
 */
async function abrirSesion() {
  const res = await pedir('/search', {}, 'HEAD');
  const cookie = res.headers
    .getSetCookie()
    .map((c) => c.split(';')[0])
    .join('; ');
  if (!cookie) throw new Error('CENTURY 21 no entregó la sesión de visitante');
  return cookie;
}

function numeroONull(v) {
  if (v == null || v === '') return null;
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

function formatearPrecio(precio, moneda) {
  const n = precio.toLocaleString('es-AR', { maximumFractionDigits: 0 });
  return moneda === 'ARS' ? `$${n}` : `${moneda || 'USD'} ${n}`;
}

/** Une textos salteando vacíos y repetidos ("La plata" = "La Plata"). */
function unirUnicos(partes) {
  const vistos = new Set();
  return partes
    .filter((x) => {
      const clave = x.toLowerCase();
      if (!x || vistos.has(clave)) return false;
      vistos.add(clave);
      return true;
    })
    .join(', ');
}

function ordenarFotos(imagenes) {
  return (imagenes || [])
    .filter((f) => f && f.image_path)
    .sort((a, b) => (a.order_id || 0) - (b.order_id || 0));
}

/**
 * Convierte un resultado crudo del buscador a nuestro formato estable.
 *
 * Se copian sólo los campos elegidos, nunca el objeto entero: el buscador
 * también manda comisiones, IDs de clientes y el precio real de los avisos
 * marcados como "consultar precio", y nada de eso tiene que llegar a la web.
 */
function normalizar(r) {
  const tipo = r.prop_type || '';
  const precio = r.price_hidden ? null : numeroONull(r.price) || null;
  const moneda = r.currency_id || null;
  const alquiler = r.operation_type !== 'sell';
  const fotos = ordenarFotos(r.images).map((f) => f.image_path);

  const direccion = r.addr_hidden ? '' : (r.addr_street || '').trim();
  const barrio = (r.addr_neighborhood || '').trim();
  const ciudad = (r.addr_district || '').trim();

  return {
    id: String(r.property_id),
    titulo: (r.title || '').trim(),
    tipo,
    tipoLabel: TIPO_LABEL[tipo] || 'Propiedad',
    grupo: GRUPO[tipo] || 'otros',
    operacion: alquiler ? 'alquiler' : 'venta',
    operacionLabel: alquiler ? 'En alquiler' : 'En venta',
    estadoLabel: ESTADO_LABEL[r.status] || null,

    precio,
    moneda,
    precioLabel: precio == null ? 'A consultar' : formatearPrecio(precio, moneda),
    // Para ordenar sólo se comparan dólares: 3.900.000 ARS no es más caro que
    // 350.000 USD. Los avisos en pesos quedan al final, con los "A consultar".
    precioOrden: moneda === 'USD' ? precio : null,

    m2Cubierta: numeroONull(r.covered_square_meters),
    m2Total: numeroONull(r.land_square_meters),
    dormitorios: numeroONull(r.bedrooms),
    banos: numeroONull(r.bathrooms),
    cocheras: numeroONull(r.garage),

    direccion,
    barrio,
    ciudad,
    provincia: (r.addr_region || '').trim(),
    ubicacion: unirUnicos([direccion, barrio, ciudad]),

    url: r.property_url || `${BASE}/propiedades/${r.property_id}`,
    fotos,
    fotoPrincipal: fotos[0] || null,
    totalFotos: fotos.length,
    masFotos: fotos.length >= FOTOS_EN_LISTADO,

    exclusiva: r.contract_type === 'Exclusiva',
    fechaAlta: r.created_at || null,
    fechaModificacion: r.updated_at || null,
  };
}

/**
 * Elige las propiedades del hero: en venta, disponibles y con varias fotos,
 * priorizando casas y exclusivas. Una sola por dirección, porque las unidades
 * de un mismo emprendimiento comparten los renders.
 */
function elegirDestacadas(propiedades, cantidad = 4) {
  const peso = (p) =>
    (p.grupo === 'casas' ? 100 : p.grupo === 'departamentos' ? 50 : 0) +
    (p.exclusiva ? 20 : 0) +
    p.totalFotos;

  const direcciones = new Set();
  return propiedades
    .filter((p) => p.operacion === 'venta' && !p.estadoLabel && p.totalFotos >= 5)
    .sort((a, b) => peso(b) - peso(a))
    .filter((p) => {
      const clave = p.ubicacion.toLowerCase();
      if (direcciones.has(clave)) return false;
      direcciones.add(clave);
      return true;
    })
    .slice(0, cantidad)
    .map((p) => ({
      id: p.id,
      titulo: p.titulo,
      ubicacion: p.ubicacion,
      precioLabel: p.precioLabel,
      tipoLabel: p.tipoLabel,
      url: p.url,
      foto: p.fotoPrincipal,
    }));
}

/** Trae TODAS las propiedades publicadas del asesor. */
async function listarPropiedades() {
  const cookie = await abrirSesion();

  const pagina = async (n) => {
    const q = new URLSearchParams({
      org_id: OFICINA_ID,
      limit: String(POR_PAGINA),
      page: String(n),
      with_total: 'true',
    });
    const res = await pedir(`/api/search?${q}`, { Cookie: cookie, Accept: 'application/json' });
    const json = await res.json();
    if (!Array.isArray(json.data)) throw new Error('El buscador de CENTURY 21 cambió de formato');
    return json;
  };

  const primera = await pagina(1);
  const totalPaginas = Math.min((primera.pagination && primera.pagination.total_pages) || 1, MAX_PAGINAS);
  const resto = await Promise.all(
    Array.from({ length: totalPaginas - 1 }, (_, i) => pagina(i + 2))
  );

  // Map por ID: si publican algo mientras paginamos, un aviso puede venir dos veces.
  const porId = new Map();
  [primera, ...resto]
    .flatMap((p) => p.data)
    .filter((r) => r.user_id === ASESOR_ID)
    .forEach((r) => porId.set(String(r.property_id), normalizar(r)));
  const propiedades = [...porId.values()];

  // Cero avisos es casi seguro que cambiaron los IDs o el filtro, no que
  // Francisco se quedó sin propiedades. Con el error, la web usa el respaldo.
  if (!propiedades.length) {
    throw new Error('CENTURY 21 no devolvió propiedades del asesor');
  }

  return {
    actualizado: new Date().toISOString(),
    destacadas: elegirDestacadas(propiedades),
    fuente: OFICINA_URL,
    asesor: { id: ASESOR_ID, nombre: 'Francisco di Rago', oficina: 'CENTURY 21 Espósito' },
    total: propiedades.length,
    propiedades,
  };
}

/**
 * Parsea una respuesta RSC ("Flight") de Next.js. Son filas `id:contenido`:
 * JSON hasta el fin de línea, o `T<largo hex>,<texto>` para textos largos.
 * Devuelve los árboles JSON y los textos por ID.
 */
function parsearRsc(buf) {
  const arboles = [];
  const textos = new Map();
  let i = 0;

  while (i < buf.length) {
    const dosPuntos = buf.indexOf(':', i);
    if (dosPuntos === -1) break;
    const id = buf.toString('utf8', i, dosPuntos).trim();
    const inicio = dosPuntos + 1;

    if (buf[inicio] === 0x54 /* T */) {
      const coma = buf.indexOf(',', inicio);
      const largo = parseInt(buf.toString('utf8', inicio + 1, coma), 16);
      if (coma === -1 || !Number.isFinite(largo)) break;
      textos.set(id, buf.toString('utf8', coma + 1, coma + 1 + largo));
      i = coma + 1 + largo;
      continue;
    }

    let fin = buf.indexOf('\n', inicio);
    if (fin === -1) fin = buf.length;
    try {
      arboles.push(JSON.parse(buf.toString('utf8', inicio, fin)));
    } catch {
      // Filas de módulos, hints y errores: no son JSON y no nos interesan.
    }
    i = fin + 1;
  }

  return { arboles, textos };
}

function recorrer(nodo, visitar) {
  if (!nodo || typeof nodo !== 'object') return;
  visitar(nodo);
  Object.values(nodo).forEach((hijo) => recorrer(hijo, visitar));
}

/** Textos visibles de un nodo de React (["$", tipo, key, props]). */
function textoDe(nodo) {
  if (typeof nodo === 'string') return nodo.startsWith('$') ? '' : nodo;
  if (typeof nodo === 'number') return String(nodo);
  if (!Array.isArray(nodo)) return '';
  if (nodo[0] === '$') return nodo[1] === 'svg' ? '' : textoDe(nodo[3] && nodo[3].children);
  return nodo.map(textoDe).join('');
}

/**
 * Ficha completa de una propiedad: todas las fotos, descripción y amenities.
 * Se pide sólo cuando el visitante abre la galería.
 */
async function detallePropiedad(id) {
  const limpio = String(id).replace(/[^\d]/g, '');
  if (!limpio) throw new Error('ID inválido');

  // La ruta es /propiedades/pais/region/zona/operacion/tipo/titulo-ID y el
  // servidor sólo mira el ID del final; el resto es decorativo.
  const res = await pedir(`/propiedades/argentina/-/-/-/-/p-${limpio}`, { RSC: '1' });
  const { arboles, textos } = parsearRsc(Buffer.from(await res.arrayBuffer()));

  let imagenes = [];
  let descripcion = '';
  const amenities = [];

  recorrer(arboles, (n) => {
    if (Array.isArray(n)) {
      // Cada característica es un <li> dentro de <div key="caracteristicas-...">
      if (n[0] === '$' && typeof n[2] === 'string' && n[2].startsWith('caracteristicas-')) {
        recorrer(n[3], (li) => {
          if (Array.isArray(li) && li[0] === '$' && li[1] === 'li') {
            const texto = textoDe(li).trim();
            if (texto) amenities.push(texto);
          }
        });
      }
      return;
    }

    // La página también trae propiedades similares: sólo valen las fotos de ésta.
    if (
      Array.isArray(n.images) &&
      n.images.length > imagenes.length &&
      n.images.every((f) => f && f.image_path && String(f.property_id) === limpio)
    ) {
      imagenes = n.images;
    }

    // El componente de la descripción recibe esa única prop.
    if (!descripcion && typeof n.description === 'string' && Object.keys(n).length === 1) {
      const ref = /^\$([0-9a-f]+)$/.exec(n.description);
      descripcion = ref ? textos.get(ref[1]) || '' : n.description;
    }
  });

  if (!imagenes.length && !descripcion) {
    throw new Error(`CENTURY 21 no devolvió la ficha ${limpio}`);
  }

  const fotos = ordenarFotos(imagenes).map((f) => ({
    grande: f.image_path,
    thumb: f.thumbnail_path || f.image_path,
    alt: '',
  }));

  return {
    id: limpio,
    descripcion: descripcion.replace(/\r\n/g, '\n').trim(),
    amenities: [...new Set(amenities)],
    fotos,
    totalFotos: fotos.length,
  };
}

module.exports = { listarPropiedades, detallePropiedad };
