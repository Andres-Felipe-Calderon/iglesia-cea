"use client";

import { useEffect, useState } from "react";
import { client } from "@/sanity/client";

export interface EstadoEnVivo {
  enVivo: boolean;
  enVivoTitulo?: string;
  videoEnVivo?: string;
}

const QUERY = `*[_id == "configuracionSitio"][0]{ enVivo, enVivoTitulo, videoEnVivo }`;

/**
 * Estado del interruptor «Estamos en vivo», leído desde el navegador.
 *
 * El HTML del servidor trae un valor inicial (puede estar en caché), y el
 * navegador lo confirma con Sanity al cargar, cada 20 s y al volver a la
 * pestaña. Va directo a la API (sin la CDN, que el navegador además guarda
 * 60 s): encender o apagar la transmisión se refleja en ~20 segundos.
 */
export function useEstadoEnVivo(inicial: EstadoEnVivo): EstadoEnVivo {
  const [estado, setEstado] = useState<EstadoEnVivo>(inicial);

  useEffect(() => {
    if (!client) return;
    const sanity = client.withConfig({ useCdn: false });
    let vivo = true;

    const consultar = async () => {
      try {
        const r = await sanity.fetch<EstadoEnVivo | null>(QUERY, {}, { cache: "no-store" });
        if (!vivo || !r) return;
        setEstado({
          enVivo: Boolean(r.enVivo),
          enVivoTitulo: r.enVivoTitulo ?? undefined,
          videoEnVivo: r.videoEnVivo ?? undefined,
        });
      } catch {
        // Sin conexión: se queda con el último valor conocido.
      }
    };

    consultar();
    const id = window.setInterval(consultar, 20_000);
    const alVolver = () => document.visibilityState === "visible" && consultar();
    document.addEventListener("visibilitychange", alVolver);
    return () => {
      vivo = false;
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", alVolver);
    };
  }, []);

  return estado;
}
