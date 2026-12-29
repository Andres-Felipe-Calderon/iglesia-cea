"use client";

import { useEffect, useState } from "react";
import { escucharServidor, publicarEnServidor } from "./relevo-servidor";

/**
 * Canal entre el panel «Canciones» (acoplable de OBS) y los gráficos de
 * letra (templo y transmisión). Mismo mecanismo que canal-versiculo:
 * BroadcastChannel/localStorage cuando comparten navegador y, como en OBS
 * el acoplable y la fuente de navegador van aislados, también el relevo
 * del servidor (/api/canal).
 */

export type EstadoLetra =
  | {
      visible: true;
      cancionId: string;
      titulo: string;
      etiqueta: string;
      texto: string;
      /** Posición de la diapositiva (desde 0) y total de la canción. */
      indice: number;
      total: number;
      t: number;
    }
  | { visible: false; t: number };

type EstadoSinHora = EstadoLetra extends infer E ? (E extends unknown ? Omit<E, "t"> : never) : never;

const CLAVE = "cea-letra-en-pantalla";
const CANAL = "cea-letra";

function leer(): EstadoLetra | null {
  try {
    const crudo = window.localStorage.getItem(CLAVE);
    return crudo ? (JSON.parse(crudo) as EstadoLetra) : null;
  } catch {
    return null;
  }
}

/** Envía un nuevo estado a todos los gráficos abiertos. */
export function emitirLetra(estado: EstadoSinHora) {
  const conHora = { ...estado, t: Date.now() } as EstadoLetra;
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

/** Letra actual en pantalla (null = nunca se usó el panel). */
export function useEstadoLetra(): EstadoLetra | null {
  const [estado, setEstado] = useState<EstadoLetra | null>(null);

  useEffect(() => {
    const aplicar = (nuevo: EstadoLetra | null) =>
      setEstado((viejo) => (nuevo && (!viejo || nuevo.t > viejo.t) ? nuevo : viejo));

    aplicar(leer());

    let bc: BroadcastChannel | null = null;
    try {
      bc = new BroadcastChannel(CANAL);
      bc.onmessage = (e) => aplicar(e.data as EstadoLetra);
    } catch {
      bc = null;
    }
    const onStorage = (e: StorageEvent) => e.key === CLAVE && aplicar(leer());
    window.addEventListener("storage", onStorage);
    const id = window.setInterval(() => aplicar(leer()), 1000);
    const dejarDeEscuchar = escucharServidor<EstadoLetra>(CANAL, aplicar);

    return () => {
      bc?.close();
      window.removeEventListener("storage", onStorage);
      window.clearInterval(id);
      dejarDeEscuchar();
    };
  }, []);

  return estado;
}

/** Líneas no vacías de una estrofa. */
export function lineas(texto: string): string[] {
  return texto
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);
}

/**
 * Tamaño de letra (en vw) para que la estrofa quepa: limita por la línea
 * más larga (ancho) y por la cantidad de líneas (alto). `maximo`, `ancho` y
 * `alto` son el tope de letra y el área disponible, todo en vw.
 */
export function tamanoLetra(texto: string, maximo: number, ancho: number, alto: number): string {
  const ls = lineas(texto);
  const larga = Math.max(1, ...ls.map((l) => l.length));
  // ~0,5 em por carácter en la tipografía display; interlineado 1,25.
  const porAncho = ancho / (larga * 0.5);
  const porAlto = alto / (Math.max(1, ls.length) * 1.25);
  return `${Math.min(maximo, porAncho, porAlto).toFixed(2)}vw`;
}
