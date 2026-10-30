"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Play, X } from "lucide-react";
import type { Predicacion } from "@/lib/types";
import { embedVideo, miniaturaYoutube } from "@/lib/youtube";
import { formatearFecha } from "@/lib/utils";

/**
 * Grilla de predicaciones. Al elegir una se abre un reproductor en un
 * <dialog> nativo (foco atrapado y cierre con Escape gratis). El iframe
 * solo se monta mientras el diálogo está abierto: así no se carga YouTube
 * por cada tarjeta.
 */
export function PredicacionesLista({ predicaciones }: { predicaciones: Predicacion[] }) {
  const dialogo = useRef<HTMLDialogElement>(null);
  const [actual, setActual] = useState<Predicacion | null>(null);

  useEffect(() => {
    const d = dialogo.current;
    if (!d) return;
    if (actual && !d.open) d.showModal();
    if (!actual && d.open) d.close();
  }, [actual]);

  return (
    <>
      <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {predicaciones.map((p) => (
          <li key={p._id}>
            <button
              type="button"
              onClick={() => setActual(p)}
              className="tarjeta-viva group flex h-full w-full flex-col overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface text-left shadow-sm"
            >
              <span className="relative block aspect-video overflow-hidden bg-cea-noche">
                <Image
                  src={miniaturaYoutube(p.youtubeId)}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute inset-0 grid place-items-center bg-cea-noche/30 transition-colors group-hover:bg-cea-noche/10">
                  <span className="grid size-16 place-items-center rounded-full bg-white/95 text-cea-noche shadow-lg transition-transform duration-500 group-hover:scale-110">
                    <Play className="ml-1 size-7 fill-current" aria-hidden="true" />
                  </span>
                </span>
                {p.serie && (
                  <span className="absolute left-3 top-3 rounded-full bg-cea-noche/80 px-3 py-1 text-xs font-semibold text-fuego-1 backdrop-blur">
                    {p.serie}
                  </span>
                )}
              </span>
              <span className="flex flex-1 flex-col gap-2 p-6">
                <span className="text-xs font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                  {formatearFecha(`${p.fecha}T12:00:00.000Z`)}
                  {p.predicador && ` · ${p.predicador}`}
                </span>
                <span className="font-display text-[length:var(--font-size-lg)] font-bold leading-snug transition-colors group-hover:text-primary">
                  {p.titulo}
                </span>
                {p.resumen && (
                  <span className="line-clamp-2 text-[length:var(--font-size-sm)] text-muted-foreground">
                    {p.resumen}
                  </span>
                )}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialogo}
        onClose={() => setActual(null)}
        onClick={(e) => {
          // Clic en el fondo (fuera del contenido) cierra el diálogo.
          if (e.target === e.currentTarget) setActual(null);
        }}
        aria-label={actual ? `Reproduciendo: ${actual.titulo}` : undefined}
        className="m-auto w-[min(64rem,calc(100vw-2rem))] overflow-visible bg-transparent p-0 backdrop:bg-cea-noche/85 backdrop:backdrop-blur-sm"
      >
        {actual && (
          <div className="relative">
            <button
              type="button"
              onClick={() => setActual(null)}
              className="absolute -top-14 right-0 grid size-11 place-items-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
              aria-label="Cerrar video"
            >
              <X className="size-6" aria-hidden="true" />
            </button>
            <div className="aspect-video overflow-hidden rounded-[var(--radius-xl)] bg-black shadow-lg">
              <iframe
                src={embedVideo(actual.youtubeId, true)}
                title={actual.titulo}
                className="h-full w-full"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                allowFullScreen
              />
            </div>
            <p className="mt-4 font-display text-xl font-bold text-white">{actual.titulo}</p>
          </div>
        )}
      </dialog>
    </>
  );
}
