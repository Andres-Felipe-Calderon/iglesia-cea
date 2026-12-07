import { cacheLife } from "next/cache";
import { groq } from "next-sanity";
import { client } from "@/sanity/client";
import { sanityHabilitado } from "@/sanity/env";
import { urlParaImagen } from "@/sanity/image";
import {
  anunciosMock,
  albumesMock,
  configuracionMock,
  eventosMock,
  ministeriosMock,
  predicacionesMock,
} from "./mock-data";
import type {
  Album,
  Anuncio,
  ConfiguracionSitio,
  Evento,
  Ministerio,
  Predicacion,
} from "./types";
import { idDeYoutube } from "./youtube";

/**
 * Capa de datos.
 *
 * Cada función devuelve datos de Sanity si hay un proyecto configurado,
 * o datos de ejemplo (mock) en caso contrario. Así el sitio siempre
 * funciona, con o sin credenciales.
 *
 * Todas las funciones usan `"use cache"` para ser compatibles con el
 * prerender de cacheComponents (Next.js 16), con el perfil «minutes»:
 * lo que se publica en /studio aparece en el sitio en ~1 minuto.
 */

// --- Helpers de conversión de bloques de Portable Text a texto plano ---
interface BloquePortable {
  _type: string;
  children?: { text?: string }[];
}

function bloquesATexto(bloques: unknown): string[] {
  if (!Array.isArray(bloques)) return [];
  return (bloques as BloquePortable[])
    .filter((b) => b?._type === "block")
    .map((b) => (b.children ?? []).map((c) => c.text ?? "").join(""))
    .filter((t) => t.trim().length > 0);
}

interface ImagenSanity {
  alt?: string;
  asset?: unknown;
}

function imagenDesdeSanity(imagen: ImagenSanity | undefined, altFallback: string) {
  if (!imagen?.asset) return undefined;
  return {
    url: urlParaImagen(imagen as never),
    alt: imagen.alt ?? altFallback,
  };
}

/**
 * Consulta a Sanity tolerante a fallos de red: si la API no responde
 * (p. ej. timeout durante el build), devuelve null y cada función cae
 * en sus datos de ejemplo en vez de romper el prerender.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
async function consultar(query: string): Promise<any> {
  if (!client) return null;
  try {
    return await client.fetch(query);
  } catch (error) {
    console.warn("[sanity] consulta fallida, se usan datos de ejemplo:", (error as Error).message);
    return null;
  }
}

// ============================ CONFIGURACIÓN ============================

export async function obtenerConfiguracion(): Promise<ConfiguracionSitio> {
  "use cache";
  // El interruptor «Estamos en vivo» NO depende de esta caché: el navegador
  // lo confirma directo con Sanity (useEstadoEnVivo). Un cacheLife más corto
  // (expire < 5 min) hace que Next trate esto como dato dinámico y rompe el
  // prerender del layout.
  cacheLife("minutes");
  if (!sanityHabilitado || !client) return configuracionMock;

  const query = groq`*[_type == "configuracionSitio"][0]{
    nombre, lema, descripcion, direccion, telefono, correo,
    enlaceTransmision, mapaEmbedUrl,
    enVivo, enVivoTitulo, videoEnVivo, youtubeCanal, youtubeCanalId,
    horarios[]{dia, hora, nombre},
    redes[]{plataforma, url},
    heroImagen, versiculo
  }`;
  const data = await consultar(query);
  if (!data) return configuracionMock;

  return {
    ...configuracionMock,
    ...data,
    heroImagen:
      imagenDesdeSanity(data.heroImagen, "Imagen principal de la iglesia") ??
      configuracionMock.heroImagen,
  };
}

// ============================== ANUNCIOS ==============================

export async function obtenerAnuncios(): Promise<Anuncio[]> {
  "use cache";
  cacheLife("minutes");
  if (!sanityHabilitado || !client) return anunciosMock;

  const query = groq`*[_type == "anuncio"] | order(fechaPublicacion desc){
    _id, titulo, "slug": slug.current, resumen, cuerpo,
    imagen, fechaPublicacion, destacado
  }`;
  const data = await consultar(query);
  if (!Array.isArray(data) || data.length === 0) return anunciosMock;

  return data.map((a) => ({
    _id: a._id,
    titulo: a.titulo,
    slug: a.slug,
    resumen: a.resumen,
    cuerpo: bloquesATexto(a.cuerpo),
    imagen: imagenDesdeSanity(a.imagen, a.titulo),
    fechaPublicacion: a.fechaPublicacion,
    destacado: !!a.destacado,
  }));
}

export async function obtenerAnuncio(slug: string): Promise<Anuncio | null> {
  "use cache";
  cacheLife("minutes");
  const todos = sanityHabilitado ? await obtenerAnuncios() : anunciosMock;
  return todos.find((a) => a.slug === slug) ?? null;
}

// =============================== EVENTOS ===============================

export async function obtenerEventos(): Promise<Evento[]> {
  "use cache";
  cacheLife("minutes");
  if (!sanityHabilitado || !client) return eventosMock;

  const query = groq`*[_type == "evento"] | order(inicio asc){
    _id, titulo, "slug": slug.current, descripcion,
    inicio, fin, lugar, imagen, enlaceInscripcion, cuentaRegresiva
  }`;
  const data = await consultar(query);
  if (!Array.isArray(data) || data.length === 0) return eventosMock;

  return data.map((e) => ({
    _id: e._id,
    titulo: e.titulo,
    slug: e.slug,
    descripcion: bloquesATexto(e.descripcion),
    inicio: e.inicio,
    fin: e.fin,
    lugar: e.lugar,
    imagen: imagenDesdeSanity(e.imagen, e.titulo),
    enlaceInscripcion: e.enlaceInscripcion,
    cuentaRegresiva: Boolean(e.cuentaRegresiva),
  }));
}

export async function obtenerEvento(slug: string): Promise<Evento | null> {
  "use cache";
  cacheLife("minutes");
  const todos = sanityHabilitado ? await obtenerEventos() : eventosMock;
  return todos.find((e) => e.slug === slug) ?? null;
}

// =============================== GALERÍA ===============================

export async function obtenerAlbumes(): Promise<Album[]> {
  "use cache";
  cacheLife("minutes");
  if (!sanityHabilitado || !client) return albumesMock;

  const query = groq`*[_type == "album"] | order(fecha desc){
    _id, titulo, "slug": slug.current, fecha,
    fotos[]{alt, asset}
  }`;
  const data = await consultar(query);
  if (!Array.isArray(data) || data.length === 0) return albumesMock;

  return data.map((al) => {
    const fotos = (al.fotos ?? [])
      .filter((f: ImagenSanity) => f?.asset)
      .map((f: ImagenSanity) => ({
        url: urlParaImagen(f as never),
        alt: f.alt ?? al.titulo,
      }));
    return {
      _id: al._id,
      titulo: al.titulo,
      slug: al.slug,
      fecha: al.fecha,
      portada: fotos[0],
      fotos,
    };
  });
}

export async function obtenerAlbum(slug: string): Promise<Album | null> {
  "use cache";
  cacheLife("minutes");
  const todos = sanityHabilitado ? await obtenerAlbumes() : albumesMock;
  return todos.find((a) => a.slug === slug) ?? null;
}

// ============================= MINISTERIOS =============================

export async function obtenerMinisterios(): Promise<Ministerio[]> {
  "use cache";
  cacheLife("minutes");
  if (!sanityHabilitado || !client) return ministeriosMock;

  const query = groq`*[_type == "ministerio"] | order(nombre asc){
    _id, nombre, "slug": slug.current, descripcion, imagen, lider
  }`;
  const data = await consultar(query);
  if (!Array.isArray(data) || data.length === 0) return ministeriosMock;

  return data.map((m) => ({
    _id: m._id,
    nombre: m.nombre,
    slug: m.slug,
    descripcion: m.descripcion,
    imagen: imagenDesdeSanity(m.imagen, m.nombre),
    lider: m.lider ?? "Líder por confirmar",
  }));
}

// ============================ PREDICACIONES ============================

export async function obtenerPredicaciones(): Promise<Predicacion[]> {
  "use cache";
  cacheLife("minutes");
  if (!sanityHabilitado || !client) return predicacionesMock;

  const query = groq`*[_type == "predicacion"] | order(fecha desc){
    _id, titulo, youtube, fecha, predicador, serie, resumen
  }`;
  const data = await consultar(query);
  if (!Array.isArray(data)) return predicacionesMock;

  return data.flatMap((p) => {
    const youtubeId = idDeYoutube(p.youtube);
    if (!youtubeId) return [];
    return [
      {
        _id: p._id,
        titulo: p.titulo,
        youtubeId,
        fecha: p.fecha,
        predicador: p.predicador ?? undefined,
        serie: p.serie ?? undefined,
        resumen: p.resumen ?? undefined,
      },
    ];
  });
}

// ======================= EN VIVO DEL CANAL (YouTube) =======================

/**
 * Averigua qué video está transmitiendo ahora un canal de YouTube leyendo
 * su página /live (YouTube redirige el «canonical» al video en vivo).
 * Evita el embed `live_stream?channel=`, que YouTube ya no garantiza.
 * Ante cualquier fallo devuelve null y la página usa el respaldo.
 */
export async function obtenerVideoEnVivoDeCanal(
  canalId: string,
): Promise<string | null> {
  "use cache";
  cacheLife("minutes");
  try {
    const res = await fetch(
      `https://www.youtube.com/channel/${encodeURIComponent(canalId)}/live`,
      {
        headers: { "User-Agent": "Mozilla/5.0", "Accept-Language": "es" },
        signal: AbortSignal.timeout(6000),
      },
    );
    if (!res.ok) return null;
    const html = await res.text();
    if (!html.includes('"isLive":true')) return null;
    const canonical = html.match(
      /<link rel="canonical" href="https:\/\/www\.youtube\.com\/watch\?v=([\w-]{11})"/,
    );
    return canonical ? canonical[1] : null;
  } catch {
    return null;
  }
}
