"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/utils";

/**
 * Reproductor del en vivo. El reproductor de YouTube tarda unos segundos en
 * conectarse a una transmisión y mientras tanto se pinta negro; para que no
 * se vea un cuadro vacío, debajo va la miniatura del en vivo con un aviso
 * «Conectando…», y el iframe aparece con un fundido cuando ya cargó.
 */
export function ReproductorEnVivo({
  src,
  titulo,
  poster,
}: {
  src: string;
  titulo: string;
  /** Miniatura del en vivo (si se conoce el ID del video). */
  poster?: string;
}) {
  const [listo, setListo] = useState(false);

  // Respaldo: si el iframe cargó antes de la hidratación, «onLoad» no llega;
  // a los 6 s se muestra igual para no dejarlo oculto nunca.
  useEffect(() => {
    const id = window.setTimeout(() => setListo(true), 6000);
    return () => window.clearTimeout(id);
  }, [src]);

  return (
    <div className="relative aspect-video bg-cea-noche">
      {/* Capa de espera: miniatura + aviso, visible hasta que carga YouTube */}
      <div
        aria-hidden={listo}
        className={cn(
          "absolute inset-0 transition-opacity duration-700",
          listo && "pointer-events-none opacity-0",
        )}
      >
        {poster && (
          <Image
            src={poster}
            alt=""
            fill
            priority
            sizes="(min-width: 1024px) 66vw, 100vw"
            className="object-cover opacity-60 blur-[2px]"
          />
        )}
        <div className="absolute inset-0 grid place-items-center bg-cea-noche/40">
          <div className="flex flex-col items-center gap-4 text-white">
            <span className="relative flex size-14">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-red-500/50" />
              <span className="relative grid size-14 place-items-center rounded-full bg-red-600 shadow-[0_0_30px_rgba(239,68,68,0.6)]">
                <span className="size-3 rounded-full bg-white" />
              </span>
            </span>
            <p role="status" className="text-sm font-semibold tracking-wide text-white/90">
              Conectando con la transmisión…
            </p>
          </div>
        </div>
      </div>

      <iframe
        src={src}
        title={titulo}
        // Margen tras «load»: el reproductor aún tarda un instante en pintar.
        onLoad={() => window.setTimeout(() => setListo(true), 1200)}
        className={cn(
          "relative h-full w-full transition-opacity duration-700",
          listo ? "opacity-100" : "opacity-0",
        )}
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
        allowFullScreen
      />
    </div>
  );
}
