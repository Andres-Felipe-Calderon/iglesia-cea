"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/client";
import { urlParaImagen } from "@/sanity/image";
import { configuracionMock, eventosMock } from "@/lib/mock-data";
import type { HorarioCulto } from "@/lib/types";

export interface DatosOverlay {
  horarios: HorarioCulto[];
  telefono: string;
  versiculo?: { texto: string; referencia: string };
  /** Versículos preparados para el culto (panel «Versículos» de OBS). */
  versiculos: { referencia: string; texto: string }[];
  predicadorNombre?: string;
  predicadorCargo?: string;
  mensajeEspera?: string;
  /** Frases que se turnan en la escena «Espera». */
  frasesEspera: { texto: string; referencia?: string }[];
  evento?: { titulo: string; inicio: string; lugar: string; imagen?: string };
}

/** Frases de la escena «Espera» mientras no se carguen las propias. */
const FRASES_EJEMPLO = [
  { texto: "Bienvenido a casa" },
  { texto: "Este es el día que hizo el Señor; nos gozaremos y alegraremos en él", referencia: "Salmos 118:24" },
  { texto: "Prepara tu corazón: ya casi empezamos" },
  { texto: "Donde están dos o tres congregados en mi nombre, allí estoy yo", referencia: "Mateo 18:20" },
];

/** Datos de ejemplo cuando aún no hay Sanity (o mientras carga). */
function respaldo(): DatosOverlay {
  const ev = eventosMock.find((e) => e.cuentaRegresiva);
  return {
    horarios: configuracionMock.horarios,
    telefono: configuracionMock.telefono,
    versiculo: configuracionMock.versiculo,
    versiculos: configuracionMock.versiculo ? [configuracionMock.versiculo] : [],
    frasesEspera: FRASES_EJEMPLO,
    evento: ev
      ? { titulo: ev.titulo, inicio: ev.inicio, lugar: ev.lugar, imagen: ev.imagen?.url }
      : undefined,
  };
}

const QUERY = `{
  "config": *[_id == "configuracionSitio"][0]{ horarios[]{dia, hora, nombre}, telefono, versiculo },
  "overlay": *[_id == "overlayTransmision"][0],
  "evento": *[_type == "evento" && cuentaRegresiva == true] | order(inicio asc)[0]{ titulo, inicio, lugar, imagen }
}`;

/**
 * Datos para los gráficos de OBS. Se consultan directo a Sanity desde el
 * navegador cada `cadaMs` (OBS no recarga la página), así lo que se cambia
 * en «Pantallas de transmisión (OBS)» aparece en pantalla en segundos.
 */
export function useDatosOverlay(cadaMs = 8000): DatosOverlay {
  const [datos, setDatos] = useState<DatosOverlay>(respaldo);

  useEffect(() => {
    if (!client) return;
    const sanity = client.withConfig({ useCdn: false });
    let vivo = true;

    const cargar = async () => {
      try {
        const r = await sanity.fetch(QUERY);
        if (!vivo) return;
        const base = respaldo();
        const ov = r?.overlay ?? {};
        // Lista nueva; si aún no existe, el versículo único de la versión
        // anterior o el de la Configuración del sitio.
        const unico = ov.versiculoTexto
          ? { texto: ov.versiculoTexto, referencia: ov.versiculoReferencia ?? "" }
          : (r?.config?.versiculo ?? base.versiculo);
        const lista: { referencia: string; texto: string }[] = (ov.versiculos ?? []).filter(
          (v: { referencia?: string; texto?: string }) => v?.texto,
        );
        const frases: { texto: string; referencia?: string }[] = (ov.frasesEspera ?? []).filter(
          (f: { texto?: string }) => f?.texto,
        );
        setDatos({
          frasesEspera: frases.length ? frases : base.frasesEspera,
          horarios: r?.config?.horarios?.length ? r.config.horarios : base.horarios,
          telefono: r?.config?.telefono ?? base.telefono,
          versiculo: unico,
          versiculos: lista.length ? lista : unico ? [unico] : [],
          predicadorNombre: ov.predicadorNombre,
          predicadorCargo: ov.predicadorCargo,
          mensajeEspera: ov.mensajeEspera,
          evento: r?.evento
            ? {
                titulo: r.evento.titulo,
                inicio: r.evento.inicio,
                lugar: r.evento.lugar,
                imagen: r.evento.imagen?.asset ? urlParaImagen(r.evento.imagen) : undefined,
              }
            : base.evento,
        });
      } catch {
        // Sin conexión: se queda con lo último que mostró.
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
