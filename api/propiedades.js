/**
 * GET /api/propiedades
 *
 * Devuelve el catálogo vivo de Francisco di Rago tomado de CENTURY 21 Argentina.
 * Se actualiza solo: cuando él da de alta o de baja una propiedad en el sistema
 * de la oficina, el próximo refresco de caché lo refleja acá.
 *
 * Caché: 10 min en el edge de Vercel + 24 h de `stale-while-revalidate`, así que
 * el visitante nunca espera a CENTURY 21 y la web sigue funcionando aunque el
 * origen se caiga.
 */
const { listarPropiedades } = require('./_c21');

module.exports = async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');

  if (req.method === 'OPTIONS') {
    res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
    return res.status(204).end();
  }
  if (req.method !== 'GET') {
    return res.status(405).json({ error: 'Método no permitido' });
  }

  try {
    const data = await listarPropiedades();
    res.setHeader(
      'Cache-Control',
      'public, s-maxage=600, stale-while-revalidate=86400'
    );
    res.setHeader('Content-Type', 'application/json; charset=utf-8');
    return res.status(200).json(data);
  } catch (err) {
    // Con 503 + no-store, el front cae al snapshot local sin cachear el error.
    res.setHeader('Cache-Control', 'no-store');
    return res.status(503).json({
      error: 'No se pudo consultar el catálogo de CENTURY 21',
      detalle: String(err && err.message ? err.message : err),
    });
  }
};
