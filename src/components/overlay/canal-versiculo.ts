"use client";

import { useEffect, useState } from "react";
import { escucharServidor, publicarEnServidor } from "./relevo-servidor";

/**
 * Canal entre el panel «Versículos» (acoplable de OBS) y el gráfico de
 * versículo. Ambos corren en el mismo navegador interno de OBS (mismo
 * origen), así que se comunican al instante por BroadcastChannel, sin pasar
 * por internet ni por Sanity. El último estado se guarda también en
 * localStorage: si el gráfico se recarga, retoma lo que estaba en pantalla,
 * y sirve de respaldo si BroadcastChannel no llegara. Como en OBS el
 * acoplable y la fuente de navegador resultaron aislados, también pasa por
 * el relevo del servidor (/api/canal).
 */

export type EstadoVersiculo =
  | { visible: true; referencia: string; texto: string; parte: number; total: number; t: number }
  | { visible: false; t: number };

/** Estado sin la marca de tiempo (Omit distribuido sobre la unión). */
type EstadoSinHora = EstadoVersiculo extends infer E ? (E extends unknown ? Omit<E, "t"> : never) : never;

const CLAVE = "cea-versiculo-en-pantalla";
const CANAL = "cea-versiculo";

function leer(): EstadoVersiculo | null {
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    return crudo ? (JSON.parse(crudo) as EstadoVersiculo) : null;
  } catch {
    return null;
  }
}

/** Envía un nuevo estado a todos los gráficos abiertos. */
export function emitirVersiculo(estado: EstadoSinHora) {
  const conHora = { ...estado, t: Date.now() } as EstadoVersiculo;
  try {
    window.localStorage.setItem(CLAVE, JSON.stringify(conHora));
  } catch {
    // Sin almacenamiento: queda solo el canal.
  }
  try {
    const bc = new BroadcastChannel(CANAL);
    bc.postMessage(conHora);
    bc.close();
  } catch {
    // Navegador sin BroadcastChannel: el gráfico lo toma de localStorage.
  }
  publicarEnServidor(CANAL, conHora);
}

/** Estado actual del versículo en pantalla (null = nunca se usó el panel). */
export function useEstadoVersiculo(): EstadoVersiculo | null {
  const [estado, setEstado] = useState<EstadoVersiculo | null>(null);

  useEffect(() => {
    const aplicar = (nuevo: EstadoVersiculo | null) =>
      setEstado((viejo) => (nuevo && (!viejo || nuevo.t > viejo.t) ? nuevo : viejo));

    aplicar(leer());

    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel(CANAL);
      bc.onmessage = (e) => aplicar(e.data as EstadoVersiculo);
    } catch {
      bc = null;
    }
    const onStorage = (e: StorageEvent) => e.key === CLAVE && aplicar(leer());
    window.addEventListener("storage", onStorage);
    // Respaldo por si ningún evento llega (p. ej. contextos aislados).
    const id = window.setInterval(() => aplicar(leer()), 1000);
    const dejarDeEscuchar = escucharServidor<EstadoVersiculo>(CANAL, aplicar);

    return () => {
      bc?.close();
      window.removeEventListener("storage", onStorage);
      window.clearInterval(id);
      dejarDeEscuchar();
    };
  }, []);

  return estado;
}

/**
 * Divide un pasaje largo en partes que caben en pantalla, cortando en fin de
 * frase o, si no hay, en espacio. ~240 caracteres por parte.
 */
export function partirPasaje(texto: string, max = 240): string[] {
  const limpio = texto.replace(/\s+/g, " ").trim();
  if (limpio.length <= max) return [limpio];
  const partes: string[] = [];
  let resto = limpio;
  while (resto.length > max) {
    const tramo = resto.slice(0, max + 1);
    const finFrase = Math.max(
      tramo.lastIndexOf(". "),
      tramo.lastIndexOf("; "),
      tramo.lastIndexOf(": "),
      tramo.lastIndexOf("? "),
      tramo.lastIndexOf("! "),
    );
    const corte = finFrase > max * 0.5 ? finFrase + 1 : tramo.lastIndexOf(" ");
    const pos = corte > 0 ? corte : max;
    partes.push(resto.slice(0, pos).trim());
    resto = resto.slice(pos).trim();
  }
  if (resto) partes.push(resto);
  return partes;
}

/** Tamaño de letra (en vw) según el largo del texto en pantalla. */
export function tamanoVersiculo(texto: string): string {
  const n = texto.length;
  if (n <= 90) return "2.6vw";
  if (n <= 160) return "2.25vw";
  return "1.95vw";
}
