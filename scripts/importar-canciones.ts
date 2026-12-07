/**
 * Convierte canciones a NDJSON para importar en Sanity como «Canción». Lee
 * OpenLyrics (.xml, el que exportan OpenLP, FreeShow y otros) y texto
 * plano (.txt, ver obs/canciones/letras.txt: «# Título» y la letra pegada).
 *
 * Uso:
 *   npx tsx scripts/importar-canciones.ts obs/canciones > canciones.ndjson
 *   npx sanity dataset import canciones.ndjson production --replace
 *
 * El _id sale del título («cancion-grande-es-tu-fidelidad»): se puede volver
 * a correr sin duplicar, y --replace solo sobrescribe esas canciones.
 * Si el XML trae «verseOrder», las estrofas quedan en ese orden (con el coro
 * repetido donde toque).
 */
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

let contador = 0;
const clave = () => `k${(contador++).toString(36)}`;

const ENTIDADES: Record<string, string> = { amp: "&", lt: "<", gt: ">", quot: '"', apos: "'" };
const texto = (s: string) =>
  s
    .replace(/<[^>]+>/g, "")
    .replace(/&(\w+);/g, (m, e: string) => ENTIDADES[e] ?? m)
    .replace(/&#(\d+);/g, (_, n: string) => String.fromCodePoint(Number(n)));

const slug = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");

/** «v1» → «Verso 1», «c» → «Coro», «b2» → «Puente 2»… */
function etiqueta(nombre: string): string {
  const m = /^([a-z]+)(\d*)([a-z]?)$/i.exec(nombre);
  if (!m) return nombre;
  const tipos: Record<string, string> = {
    v: "Verso",
    c: "Coro",
    p: "Pre-coro",
    b: "Puente",
    e: "Final",
    i: "Intro",
    o: "Otro",
  };
  const tipo = tipos[m[1].toLowerCase()] ?? m[1];
  // «Coro 1» cuando solo hay un coro se lee raro: el número solo si no es 1.
  const num = m[2] && !(m[2] === "1" && tipo !== "Verso") ? ` ${m[2]}` : "";
  return `${tipo}${num}`;
}

function convertir(xml: string) {
  const titulo = texto(/<title[^>]*>([\s\S]*?)<\/title>/.exec(xml)?.[1] ?? "").trim();
  const autor = texto(/<author[^>]*>([\s\S]*?)<\/author>/.exec(xml)?.[1] ?? "").trim();
  const orden = (/<verseOrder>([\s\S]*?)<\/verseOrder>/.exec(xml)?.[1] ?? "")
    .split(/\s+/)
    .filter(Boolean);

  const versos = new Map<string, string>();
  for (const m of xml.matchAll(/<verse\b[^>]*\bname="([^"]+)"[^>]*>([\s\S]*?)<\/verse>/g)) {
    const bloques = [...m[2].matchAll(/<lines\b[^>]*>([\s\S]*?)<\/lines>/g)].map((l) =>
      texto(l[1].replace(/<br\s*\/?>/g, "\n"))
        .split("\n")
        .map((x) => x.trim())
        .filter(Boolean)
        .join("\n"),
    );
    versos.set(m[1], bloques.filter(Boolean).join("\n"));
  }

  const nombres = orden.length ? orden.filter((n) => versos.has(n)) : [...versos.keys()];
  return {
    _id: `cancion-${slug(titulo)}`,
    _type: "cancion",
    titulo,
    ...(autor ? { autor } : {}),
    estrofas: nombres.map((n) => ({
      _type: "estrofa",
      _key: clave(),
      etiqueta: etiqueta(n),
      texto: versos.get(n),
    })),
  };
}

// ------------------------------------------------------------ texto plano

/** Línea que solo nombra la estrofa: «Coro», «[Verso 2]», «PUENTE:», «Coro x2». */
const RE_ETIQUETA =
  /^[[(]?\s*(coro|estribillo|verso|estrofa|pre-?coro|puente|final|intro|outro|tag)\s*(\d*)\s*[\])]?\s*:?\s*(x\s*\d+|\(?bis\)?)?\s*$/i;
/** Marcas de repetición al final de una línea: «x2», «(x3)», «(bis)». */
const RE_REPETIR = /\s*[([]?\s*(x\s*\d+|\d+\s*x|bis)\s*[)\]]?\s*$/i;

function nombreEtiqueta(tipo: string, num: string): string {
  const t = tipo.toLowerCase().replace("-", "");
  const nombres: Record<string, string> = {
    coro: "Coro",
    estribillo: "Coro",
    verso: "Verso",
    estrofa: "Verso",
    precoro: "Pre-coro",
    puente: "Puente",
    final: "Final",
    outro: "Final",
    tag: "Final",
    intro: "Intro",
  };
  return `${nombres[t] ?? tipo}${num ? ` ${num}` : ""}`;
}

function convertirTexto(bloque: string) {
  const [cabecera, ...resto] = bloque.split(/\r?\n/);
  const titulo = cabecera.trim();
  let autor = "";
  const estrofas: { etiqueta: string; texto: string }[] = [];
  let etiquetaPendiente = "";
  let actual: string[] = [];

  const cerrar = () => {
    if (actual.length) {
      estrofas.push({ etiqueta: etiquetaPendiente, texto: actual.join("\n") });
    } else if (etiquetaPendiente) {
      // Etiqueta sola sin letra («Coro» otra vez): repite la última con ese nombre.
      const previa = [...estrofas].reverse().find((e) => e.etiqueta === etiquetaPendiente);
      if (previa) estrofas.push({ ...previa });
    }
    etiquetaPendiente = "";
    actual = [];
  };

  for (const cruda of resto) {
    const linea = cruda.trim();
    // Comentarios, «Letra:» de las páginas de letras y líneas sin letras («♪♫♪»).
    if (linea.startsWith("//") || /^letras?\s*:?$/i.test(linea)) continue;
    if (linea && !/\p{L}/u.test(linea)) continue;
    const meta = /^@autor:\s*(.*)$/i.exec(linea);
    if (meta) {
      autor = meta[1].trim();
      continue;
    }
    if (!linea) {
      // Renglón en blanco: cierra la estrofa. Una etiqueta sola que ya salió
      // antes («Coro» otra vez) se repite; si es nueva, espera su letra.
      const yaSalio = estrofas.some((e) => e.etiqueta === etiquetaPendiente);
      if (actual.length || (etiquetaPendiente && yaSalio)) cerrar();
      continue;
    }
    const et = RE_ETIQUETA.exec(linea);
    if (et) {
      cerrar();
      etiquetaPendiente = nombreEtiqueta(et[1], et[2]);
      continue;
    }
    const limpia = linea.replace(RE_REPETIR, "").trim();
    if (limpia) actual.push(limpia);
  }
  cerrar();

  // Sin etiquetas: «Verso 1», «Verso 2»… para orientarse en el panel.
  // Siguen la numeración de los versos ya etiquetados para no repetir número.
  let n = Math.max(0, ...estrofas.map((e) => Number(/^Verso (\d+)$/.exec(e.etiqueta)?.[1] ?? 0)));
  for (const e of estrofas) if (!e.etiqueta) e.etiqueta = `Verso ${++n}`;

  return {
    _id: `cancion-${slug(titulo)}`,
    _type: "cancion",
    titulo,
    ...(autor ? { autor } : {}),
    estrofas: estrofas.map((e) => ({ _type: "estrofa", _key: clave(), ...e })),
  };
}

/** Un .txt trae varias canciones, cada una desde su línea «# Título». */
function convertirArchivoTexto(contenido: string) {
  return contenido
    .split(/^#\s+/m)
    .slice(1)
    .map(convertirTexto);
}

// ------------------------------------------------------------------ main

const ruta = process.argv[2] ?? "obs/canciones";
const archivos = statSync(ruta).isDirectory()
  ? readdirSync(ruta)
      .filter((f) => /\.(xml|txt)$/i.test(f))
      .map((f) => join(ruta, f))
  : [ruta];

for (const archivo of archivos) {
  const contenido = readFileSync(archivo, "utf8");
  const docs = archivo.toLowerCase().endsWith(".txt")
    ? convertirArchivoTexto(contenido)
    : [convertir(contenido)];
  for (const doc of docs) {
    if (!doc.titulo || !doc.estrofas.length) {
      console.error(`Omitida (sin título o sin letra): ${doc.titulo || archivo}`);
      continue;
    }
    console.log(JSON.stringify(doc));
  }
}
