/**
 * Utilidades de YouTube. Los videos se reproducen desde YouTube (no se
 * alojan en el sitio ni en Sanity); aquí solo se arman URLs.
 */

/** Extrae el ID de 11 caracteres de cualquier enlace común de YouTube. */
export function idDeYoutube(url?: string | null): string | null {
  if (!url) return null;
  const m = url.match(
    /(?:youtu\.be\/|youtube(?:-nocookie)?\.com\/(?:watch\?(?:.*&)?v=|embed\/|live\/|shorts\/|v\/))([\w-]{11})/,
  );
  return m ? m[1] : null;
}

/** Miniatura del video servida por YouTube. */
export function miniaturaYoutube(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault.jpg`;
}

/** Miniatura de un en vivo (fondo mientras conecta el reproductor). */
export function miniaturaEnVivo(id: string): string {
  return `https://i.ytimg.com/vi/${id}/hqdefault_live.jpg`;
}

/** URL para incrustar un video (dominio sin cookies de YouTube). */
export function embedVideo(id: string, autoplay = false): string {
  const params = new URLSearchParams({ rel: "0", modestbranding: "1" });
  if (autoplay) params.set("autoplay", "1");
  return `https://www.youtube-nocookie.com/embed/${id}?${params}`;
}

/**
 * URL para incrustar una transmisión EN VIVO. Usa www.youtube.com y no
 * youtube-nocookie.com: con en vivos, el reproductor «nocookie» pide el
 * video con credenciales y googlevideo.com lo bloquea por CORS (pantalla
 * negra). Autoplay silenciado: los navegadores bloquean el autoplay con
 * sonido; la persona activa el audio con un toque.
 */
export function embedEnVivo(id: string): string {
  const params = new URLSearchParams({
    autoplay: "1",
    mute: "1",
    playsinline: "1",
    rel: "0",
  });
  return `https://www.youtube.com/embed/${id}?${params}`;
}

/** URL que muestra automáticamente el en vivo actual de un canal. */
export function embedEnVivoDeCanal(canalId: string): string {
  return `https://www.youtube.com/embed/live_stream?channel=${encodeURIComponent(canalId)}`;
}
