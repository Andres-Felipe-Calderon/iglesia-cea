"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/client";
import { lineas } from "./canal-letra";

export interface Diapositiva {
  etiqueta: string;
  texto: string;
}

export interface Cancion {
  _id: string;
  titulo: string;
  autor?: string;
  /** Estrofas ya partidas en pantallas de máximo 4 líneas. */
  diapositivas: Diapositiva[];
}

export interface DatosCanciones {
  /** Las de «Canciones del culto», en orden (puede estar vacía). */
  culto: Cancion[];
  /** Todas, de la A a la Z. */
  todas: Cancion[];
}

interface CancionCruda {
  _id: string;
  titulo?: string;
  autor?: string;
  estrofas?: { etiqueta?: string; texto?: string }[];
}

const MAX_LINEAS = 4;

/** Estrofas → pantallas: las de más de 4 líneas se parten parejo. */
export function aDiapositivas(estrofas: CancionCruda["estrofas"]): Diapositiva[] {
  const salida: Diapositiva[] = [];
  for (const e of estrofas ?? []) {
    const ls = lineas(e?.texto ?? "");
    if (!ls.length) continue;
    const etiqueta = e?.etiqueta?.trim() || "";
    const partes = Math.ceil(ls.length / MAX_LINEAS);
    const porParte = Math.ceil(ls.length / partes);
    for (let p = 0; p < partes; p++) {
      salida.push({
        etiqueta: partes > 1 ? `${etiqueta || "Estrofa"} (${p + 1}/${partes})` : etiqueta,
        texto: ls.slice(p * porParte, (p + 1) * porParte).join("\n"),
      });
    }
  }
  return salida;
}

function normalizar(c: CancionCruda): Cancion {
  return {
    _id: c._id,
    titulo: c.titulo ?? "Sin título",
    autor: c.autor,
    diapositivas: aDiapositivas(c.estrofas),
  };
}

/** Ejemplo cuando aún no hay Sanity. */
const EJEMPLO: Cancion = normalizar({
  _id: "cancion-ejemplo",
  titulo: "Grande Es Tu Fidelidad",
  estrofas: [
    {
      etiqueta: "Verso 1",
      texto:
        "Grande es tu fidelidad\nGrande es tu fidelidad\nCada mañana se renuevan tus bondades\nNo hay sombra de variación en ti",
    },
    {
      etiqueta: "Coro",
      texto:
        "Grande es tu fidelidad Señor\nGrande es tu fidelidad\nCada día tus misericordias son nuevas\nGrande es tu fidelidad",
    },
  ],
});

const PROYECCION = `{ _id, titulo, autor, estrofas[]{ etiqueta, texto } }`;
const QUERY = `{
  "culto": *[_id == "overlayTransmision"][0].cancionesCulto[]->${PROYECCION},
  "todas": *[_type == "cancion"] | order(lower(titulo) asc) ${PROYECCION}
}`;

/**
 * Canciones para el panel «Canciones» de OBS. Se consultan directo a Sanity
 * cada `cadaMs`, así una canción agregada en /studio aparece sola.
 */
export function useCanciones(cadaMs = 15000): DatosCanciones {
  const [datos, setDatos] = useState<DatosCanciones>({ culto: [], todas: [EJEMPLO] });

  useEffect(() => {
    if (!client) return;
    const sanity = client.withConfig({ useCdn: false });
    let vivo = true;

    const cargar = async () => {
      try {
        const r = await sanity.fetch(QUERY);
        if (!vivo) return;
        const todas: Cancion[] = (r?.todas ?? []).map(normalizar);
        const culto: Cancion[] = (r?.culto ?? []).filter(Boolean).map(normalizar);
        setDatos({ culto, todas: todas.length ? todas : [EJEMPLO] });
      } catch {
        // Sin conexión: se queda con lo último que cargó.
      }
    };

    cargar();
    const id = window.setInterval(cargar, cadaMs);
    return () => {
      vivo = false;
      window.clearInterval(id);
    };
  }, [cadaMs]);

  return datos;
}
