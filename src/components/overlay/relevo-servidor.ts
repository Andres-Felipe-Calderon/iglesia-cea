"use client";

/**
 * Relevo por el servidor (/api/canal) para los canales de los paneles de
 * OBS. Hace falta porque el acoplable y la fuente de navegador de OBS no
 * comparten BroadcastChannel ni localStorage.
 */

/** Publica el último estado del canal (sin esperar respuesta). */
export function publicarEnServidor(canal: string, estado: unknown) {
  fetch(`/api/canal?c=${canal}`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(estado),
    keepalive: true,
  }).catch(() => {
    // Sin servidor: queda el canal del navegador.
  });
}

/** Consulta el canal cada `cadaMs` y entrega lo nuevo. Devuelve cómo parar. */
export function escucharServidor<T>(canal: string, aplicar: (estado: T) => void, cadaMs = 300) {
  let vivo = true;
  let ocupado = false;
  const consultar = async () => {
    if (ocupado) return;
    ocupado = true;
    try {
      const r = await fetch(`/api/canal?c=${canal}`, { cache: "no-store" });
      const estado = r.ok ? ((await r.json()) as T | null) : null;
      if (vivo && estado) aplicar(estado);
    } catch {
      // Servidor caído un momento: se reintenta en la siguiente vuelta.
    } finally {
      ocupado = false;
    }
  };
  consultar();
  const id = window.setInterval(consultar, cadaMs);
  return () => {
    vivo = false;
    window.clearInterval(id);
  };
}
