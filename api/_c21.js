/**
 * Cliente del catálogo público de CENTURY 21 Argentina.
 *
 * El sitio century21.com.ar (plataforma 21online) devuelve JSON en cualquiera
 * de sus rutas agregando `?json=1`. No hay API documentada ni key: es el mismo
 * feed que consume su propio buscador.
 *
 * Importante: el endpoint responde 500 si la request trae header `Origin`,
 * así que NO se puede llamar desde el navegador. Por eso este proxy corre en
 * el servidor (función serverless de Vercel), que además normaliza y cachea.
 */

const BASE = 'https://century21.com.ar';

// ID del asesor en el sistema de CENTURY 21 (idAsesoresDB).
// El slug que va después del número es decorativo: sólo se usa el ID.
const ASESOR_ID = 400;
const ASESOR_SLUG = 'francisco-di-rago';
const ASESOR_FILTRO = `asesor_${ASESOR_ID}-${ASESOR_SLUG}_local`;

const UA =
  'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 ' +
  '(KHTML, like Gecko) Chrome/124.0.0.0 Safari/537.36';

const TIPO_LABEL = {
  casa: 'Casa',
  'casa-duplex': 'Casa dúplex',
  departamento: 'Departamento',
  ph: 'PH',
  terreno: 'Lote / Terreno',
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
  quinta: 'casas',
  cabana: 'casas',
  departamento: 'departamentos',
  ph: 'departamentos',
  terreno: 'lotes',
  lote_residencial: 'lotes',
  campo: 'lotes',
  galpon: 'galpones',
  local: 'galpones',
  oficina: 'galpones',
  edificio: 'galpones',
};

async function pedirJson(path, { timeoutMs = 12000 } = {}) {
  const url = `${BASE}${path}${path.includes('?') ? '&' : '?'}json=1`;
  const ctrl = new AbortController();
  const t = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      signal: ctrl.signal,
      headers: {
        'User-Agent': UA,
        Accept: 'application/json,text/plain,*/*',
        'Accept-Language': 'es-AR,es;q=0.9',
      },
    });
    if (!res.ok) {
      throw new Error(`CENTURY 21 respondió ${res.status} en ${path}`);
    }
    return await res.json();
  } finally {
    clearTimeout(t);
  }
}

function numeroONull(v) {
  const n = Number(v);
  return Number.isFinite(n) ? n : null;
}

/** "$227.370.000 ARS" -> 227370000 */
function parsearMonto(txt) {
  if (!txt) return null;
  const solo = String(txt).replace(/[^\d.,]/g, '').replace(/\./g, '').replace(',', '.');
  const n = Number(solo);
  return Number.isFinite(n) && n > 0 ? n : null;
}

/**
 * Cotización implícita ARS/USD: los avisos en dólares traen el equivalente en
 * pesos, así que sale del propio feed en vez de hardcodear un número que
 * envejece. Se usa sólo para ordenar por precio, nunca para mostrar.
 */
function cotizacionImplicita(lista) {
  const ratios = lista
    .filter((p) => p.moneda === 'USD' && p.precio && p._arsSecundario)
    .map((p) => p._arsSecundario / p.precio)
    .filter((r) => r > 1)
    .sort((a, b) => a - b);
  return ratios.length ? ratios[Math.floor(ratios.length / 2)] : null;
}

/** Convierte un resultado crudo del buscador a nuestro formato estable. */
function normalizar(r) {
  const tipo = r.tipoPropiedad || '';
  const ocultarPrecio = r.ocultarPrecioInternet || !r.precio;
  const precio = ocultarPrecio ? null : numeroONull(r.precio);

  // urlCorrectaPropiedad viene con el filtro de asesor como sufijo; lo
  // conservamos para que la ficha de CENTURY 21 muestre sus datos de contacto.
  const path = r.urlCorrectaPropiedad || '';

  const fotos = (r.fotos && r.fotos.propiedadThumbnail) || [];

  return {
    id: String(r.id),
    titulo: (r.encabezado || '').trim(),
    tipo,
    tipoLabel: TIPO_LABEL[tipo] || (r.tipoPropiedadTrans || tipo || 'Propiedad'),
    grupo: GRUPO[tipo] || 'otros',
    operacion: r.tipoOperacion === 'renta' ? 'alquiler' : 'venta',
    operacionLabel: r.tipoOperacion === 'renta' ? 'En alquiler' : 'En venta',

    precio,
    moneda: r.moneda || null,
    precioLabel: precio == null ? 'A consultar' : r.precioFormat || String(precio),
    // precioOrden se completa después: hay avisos en ARS y en USD, y ordenar
    // por el número crudo mezclaría monedas (3.900.000 ARS > 350.000 USD).
    precioOrden: null,
    _arsSecundario: parsearMonto(r.precioSecundarioFormat),

    m2Cubierta: numeroONull(r.m2C),
    m2Total: numeroONull(r.m2T),
    dormitorios: numeroONull(r.recamaras),
    banos: numeroONull(r.banos),
    cocheras: numeroONull(r.estacionamientos),

    direccion: (r.calle || '').trim(),
    barrio: (r.colonia || '').trim(),
    ciudad: (r.municipio || '').trim(),
    provincia: (r.estado || '').trim(),
    lat: numeroONull(r.lat),
    lon: numeroONull(r.lon),

    url: path ? `${BASE}${path}` : `${BASE}/v/resultados/${ASESOR_FILTRO}`,
    fotos,
    fotoPrincipal: fotos[0] || null,
    totalFotos: (r.fotos && r.fotos.totalFotos) || fotos.length,

    exclusiva: Boolean(r.exclusiva),
    conVideo: Boolean(r.conVideo),
    recorridoVirtual: Boolean(r.recorridoVirtual),
    fechaAlta: r.fechaAlta || null,
    fechaModificacion: r.fechaModificacion || null,
    actualizadoLabel: r.diasModificacionTxt || null,
  };
}

/** Ubicación legible en una línea. */
function ubicacion(p) {
  return [p.direccion, p.barrio, p.ciudad]
    .filter((x, i, arr) => x && arr.indexOf(x) === i)
    .join(', ');
}

/**
 * Elige las propiedades del hero y les busca la foto en 1200x900 (el listado
 * sólo trae miniaturas de 399x299, que a pantalla completa se ven borrosas).
 * Prioriza casas en venta, exclusivas y con muchas fotos.
 */
async function elegirDestacadas(propiedades, cantidad = 4) {
  const candidatas = propiedades
    .filter((p) => p.operacion === 'venta' && p.totalFotos >= 5)
    .sort((a, b) => {
      const peso = (p) =>
        (p.grupo === 'casas' ? 100 : p.grupo === 'departamentos' ? 50 : 0) +
        (p.exclusiva ? 20 : 0) +
        Math.min(p.totalFotos, 30);
      return peso(b) - peso(a);
    })
    .slice(0, cantidad);

  const fichas = await Promise.all(
    candidatas.map((p) => detallePropiedad(p.id).catch(() => null))
  );

  return candidatas
    .map((p, i) => {
      const ficha = fichas[i];
      const foto = ficha && ficha.fotos.length ? ficha.fotos[0].grande : p.fotoPrincipal;
      if (!foto) return null;
      return {
        id: p.id,
        titulo: p.titulo,
        ubicacion: p.ubicacion,
        precioLabel: p.precioLabel,
        tipoLabel: p.tipoLabel,
        url: p.url,
        foto,
      };
    })
    .filter(Boolean);
}

/**
 * Trae TODAS las propiedades activas del asesor (pagina sola si hiciera falta).
 */
async function listarPropiedades() {
  const propiedades = [];
  const vistos = new Set();
  let pagina = 1;
  let total = 0;

  // Tope defensivo: 10 páginas x 100 = 1000 propiedades.
  while (pagina <= 10) {
    const path =
      pagina === 1
        ? `/v/resultados/${ASESOR_FILTRO}`
        : `/v/resultados/${ASESOR_FILTRO}/pagina_${pagina}`;
    const data = await pedirJson(path);
    const results = data.results || [];

    if (pagina === 1) {
      total = Number(String(data.totalHits || '0').replace(/[^\d]/g, '')) || results.length;
    }

    for (const r of results) {
      if (vistos.has(String(r.id))) continue;
      vistos.add(String(r.id));
      propiedades.push(normalizar(r));
    }

    if (results.length < 100 || propiedades.length >= total) break;
    pagina += 1;
  }

  const cotizacion = cotizacionImplicita(propiedades);

  propiedades.forEach((p) => {
    p.ubicacion = ubicacion(p);

    if (p.precio == null) {
      p.precioOrden = null; // "A consultar" va siempre al final
    } else if (p.moneda === 'ARS') {
      p.precioOrden = cotizacion ? Math.round(p.precio / cotizacion) : null;
    } else {
      p.precioOrden = p.precio;
    }

    delete p._arsSecundario;
  });

  const destacadas = await elegirDestacadas(propiedades);

  return {
    actualizado: new Date().toISOString(),
    cotizacionUsada: cotizacion ? Math.round(cotizacion) : null,
    destacadas,
    fuente: `${BASE}/v/resultados/${ASESOR_FILTRO}`,
    asesor: { id: ASESOR_ID, nombre: 'Francisco di Rago', oficina: 'CENTURY 21 Espósito' },
    total: propiedades.length,
    propiedades,
  };
}

/**
 * Ficha completa de una propiedad: fotos en alta (1200x900), descripción y
 * amenities. Se pide sólo cuando el visitante abre la galería.
 */
async function detallePropiedad(id) {
  const limpio = String(id).replace(/[^\d]/g, '');
  if (!limpio) throw new Error('ID inválido');

  const data = await pedirJson(`/propiedad/${limpio}`);

  // `large2` es la versión 1200x900; `large` es la miniatura de 399x299.
  const fotos = (data.fotos || [])
    .slice()
    .sort((a, b) => (a.orden || 0) - (b.orden || 0))
    .map((f) => ({
      grande: f.large2 || f.largeSMA || f.large,
      thumb: f.large || f.large2,
      alt: f.alt || '',
    }))
    .filter((f) => f.grande);

  const entity = data.entity || {};

  // `amenities` es un mapa {clave: {label, value, group}}. Lo aplanamos a una
  // lista de textos cortos para mostrar como chips.
  const amenities = Object.values(data.amenities || {})
    .map((a) => {
      if (!a || !a.label) return null;
      const v = a.value;
      return v === '' || v == null ? a.label : `${a.label}: ${v}`;
    })
    .filter(Boolean);

  return {
    id: limpio,
    titulo: (entity.encabezado || '').trim(),
    descripcion: (entity.descripcion || data.descripcionMeta || '')
      .replace(/\r\n/g, '\n')
      .trim(),
    ambientes: numeroONull(entity.ambientes),
    expensas: numeroONull(entity.cuotaMantenimiento) || null,
    amenities,
    fotos,
    totalFotos: fotos.length,
  };
}

module.exports = {
  BASE,
  ASESOR_ID,
  ASESOR_FILTRO,
  listarPropiedades,
  detallePropiedad,
};
