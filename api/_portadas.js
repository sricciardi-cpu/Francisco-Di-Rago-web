/**
 * Fotos elegidas a mano para el hero y las tarjetas de tipo y barrio.
 *
 * Por qué a mano: la primera foto de muchos avisos es un plano, un flyer o un
 * render con texto encima, y eso no se puede detectar desde los datos.
 *
 * Cada valor es el ID de una foto: el código largo que aparece en su URL.
 * Se usa la primera de la lista que siga publicada. Cuando una propiedad se da
 * de baja su foto se saltea sola, y si no queda ninguna se elige otra del
 * catálogo: no hace falta tocar este archivo para que la web siga andando.
 */

// En orden de aparición. Sólo entran propiedades en venta o alquiler disponibles.
const HERO = [
  '8e382f7a-c806-413b-8a38-efbf8badf50d', // 504824 · living, Av. 51, La Plata
  '8d7dda94-34de-4ad3-a8db-647245581c9a', // 338743 · casa al atardecer, Ribera
  '30242dd0-de78-4ff2-a23b-9cc91dbfb06b', // 210200 · pileta, City Bell
  '6e200b0d-1339-4b2e-bdd1-6b0f04a53ac2', // 357537 · galpón, Polo 520
];

const TIPOS = {
  casas: ['cf7e41a1-cf3d-4dcf-b0e8-c97856a642a7', 'b5910d3f-3b0e-4e91-982a-455429c088f1'],
  departamentos: ['9bbd7b0a-c00d-4615-afba-43af327ee1d3', '469fef88-c7fc-436b-9287-d9087e4d0788'],
  lotes: ['0f992047-c950-4f06-92a1-661d48a15771', '723669a7-438f-4c89-9c1b-ae0d80826c0e'],
  galpones: ['26959c24-a00b-41b4-ae05-a391d8a6190e', '7fd9d2fc-f680-4260-abbf-40dc450e43d0'],
};

const ZONAS = {
  'city-bell': ['8e786b69-2c8e-4781-bb49-07cdbb5ccb40', 'b5910d3f-3b0e-4e91-982a-455429c088f1'],
  'la-plata': ['f54a6424-adbb-4fd5-b791-0627dfd844a4', '469fef88-c7fc-436b-9287-d9087e4d0788'],
  abasto: ['81ffaa72-81fd-4da5-90e1-246c3d2f96a7', '26212e2d-8430-4bfa-ae1f-ca7ddc1c58fe'],
  gonnet: ['94930c81-ad28-4a54-88c5-be2ef2f17908'],
};

module.exports = { HERO, TIPOS, ZONAS };
