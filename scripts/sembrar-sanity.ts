/**
 * Convierte el contenido de ejemplo (src/lib/mock-data.ts) en un archivo
 * NDJSON listo para importar en Sanity, con las imágenes como
 * `_sanityAsset` (Sanity las descarga y las sube a su CDN).
 *
 * Uso:
 *   npx tsx scripts/sembrar-sanity.ts > contenido.ndjson
 *   npx sanity dataset import contenido.ndjson production --replace
 *
 * Los _id son fijos (p. ej. «evento-campamento-enraizados»), así que se
 * puede volver a correr sin duplicar; --replace sobrescribe solo esos
 * documentos y no toca lo creado a mano en /studio.
 */
import {
  albumesMock,
  anunciosMock,
  configuracionMock,
  eventosMock,
  ministeriosMock,
} from "../src/lib/mock-data";

let contador = 0;
const clave = () => `k${(contador++).toString(36)}`;

/** Imagen a resolución completa (las URLs del mock vienen recortadas). */
function imagen(url: string, alt: string) {
  const grande = url.replace(/w=\d+/, "w=2000").replace(/h=\d+/, "h=1333");
  return { _type: "image", _sanityAsset: `image@${grande}`, alt };
}

/** Párrafos de texto plano → Portable Text. */
function bloques(parrafos: string[]) {
  return parrafos.map((texto) => ({
    _type: "block",
    _key: clave(),
    style: "normal",
    markDefs: [],
    children: [{ _type: "span", _key: clave(), text: texto, marks: [] }],
  }));
}

const slug = (s: string) => ({ _type: "slug", current: s });

const docs: Record<string, unknown>[] = [];

const c = configuracionMock;
docs.push({
  _id: "configuracionSitio",
  _type: "configuracionSitio",
  nombre: c.nombre,
  lema: c.lema,
  descripcion: c.descripcion,
  direccion: c.direccion,
  horarios: c.horarios.map((h) => ({ _type: "horario", _key: clave(), ...h })),
  telefono: c.telefono,
  correo: c.correo,
  redes: c.redes.map((r) => ({ _type: "red", _key: clave(), ...r })),
  enlaceTransmision: c.enlaceTransmision,
  mapaEmbedUrl: c.mapaEmbedUrl,
  heroImagen: imagen(c.heroImagen.url, c.heroImagen.alt),
  versiculo: c.versiculo,
});

for (const a of anunciosMock) {
  docs.push({
    _id: `anuncio-${a.slug}`,
    _type: "anuncio",
    titulo: a.titulo,
    slug: slug(a.slug),
    resumen: a.resumen,
    cuerpo: bloques(a.cuerpo),
    imagen: a.imagen && imagen(a.imagen.url, a.imagen.alt),
    fechaPublicacion: a.fechaPublicacion,
    destacado: a.destacado,
  });
}

for (const e of eventosMock) {
  docs.push({
    _id: `evento-${e.slug}`,
    _type: "evento",
    titulo: e.titulo,
    slug: slug(e.slug),
    descripcion: bloques(e.descripcion),
    inicio: e.inicio,
    fin: e.fin,
    lugar: e.lugar,
    imagen: e.imagen && imagen(e.imagen.url, e.imagen.alt),
    enlaceInscripcion: e.enlaceInscripcion,
    cuentaRegresiva: Boolean(e.cuentaRegresiva),
  });
}

for (const al of albumesMock) {
  docs.push({
    _id: `album-${al.slug}`,
    _type: "album",
    titulo: al.titulo,
    slug: slug(al.slug),
    fecha: al.fecha,
    fotos: al.fotos.map((f) => ({ ...imagen(f.url, f.alt), _key: clave() })),
  });
}

for (const m of ministeriosMock) {
  docs.push({
    _id: `ministerio-${m.slug}`,
    _type: "ministerio",
    nombre: m.nombre,
    slug: slug(m.slug),
    descripcion: m.descripcion,
    imagen: m.imagen && imagen(m.imagen.url, m.imagen.alt),
    lider: m.lider,
  });
}

process.stdout.write(docs.map((d) => JSON.stringify(d)).join("\n") + "\n");
