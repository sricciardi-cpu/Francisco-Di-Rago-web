/**
 * Genera data/propiedades.json: una copia del catálogo que la web usa como
 * respaldo si /api/propiedades no está disponible (hosting sin serverless,
 * CENTURY 21 caído, etc.).
 *
 *   node scripts/snapshot.mjs
 *
 * Conviene correrlo antes de cada deploy. No es obligatorio: en Vercel el
 * catálogo vivo sale de /api/propiedades.
 */
import { writeFile, mkdir } from 'node:fs/promises';
import { createRequire } from 'node:module';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const require = createRequire(import.meta.url);
const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const { listarPropiedades } = require(join(raiz, 'api', '_c21.js'));

const data = await listarPropiedades();

if (!data.propiedades.length) {
  console.error('✗ CENTURY 21 devolvió 0 propiedades: no piso el snapshot.');
  process.exit(1);
}

const destino = join(raiz, 'data', 'propiedades.json');
await mkdir(dirname(destino), { recursive: true });
await writeFile(destino, JSON.stringify(data, null, 2) + '\n', 'utf8');

const porTipo = data.propiedades.reduce((acc, p) => {
  acc[p.grupo] = (acc[p.grupo] || 0) + 1;
  return acc;
}, {});

console.log(`✓ ${data.total} propiedades guardadas en data/propiedades.json`);
console.log('  ' + Object.entries(porTipo).map(([k, v]) => `${k}: ${v}`).join(' · '));
