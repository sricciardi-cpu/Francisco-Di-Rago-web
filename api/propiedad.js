/**
 * GET /api/propiedad?id=363034
 *
 * Ficha completa de una propiedad: todas las fotos, descripción real y
 * amenities. Se pide sólo cuando el visitante abre la galería: CENTURY 21
 * limita los pedidos, y bajar todas las fichas juntas hace que dejen de salir.
 */
const { detallePropiedad } = require('./_c21');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  const id = String((req.query && req.query.id) || '').replace(/[^\d]/g, '');
  if (!id) {
    return res.status(400).json({ error: 'Falta el parámetro id' });
  }

  try {
    const data = await detallePropiedad(id);
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=3600, stale-while-revalidate=86400'
    );
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).json(data);
  } catch (err) {
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      error: 'No se pudo consultar la ficha en CENTURY 21',
      detalle: String(err && err.message ? err.message : err),
    });
  }
};
