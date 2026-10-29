"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import type { FotoGaleria } from "@/lib/types";

/**
 * Galería con lightbox accesible:
 * - Se abre al activar una miniatura (botón nativo).
 * - Teclado: Escape cierra, flechas izquierda/derecha navegan.
 * - Enfoque atrapado dentro del diálogo; al cerrar vuelve a la miniatura.
 * - role="dialog" aria-modal con etiqueta.
 */
export function GaleriaLightbox({ fotos }: { fotos: FotoGaleria[] }) {
  const [abierto, setAbierto] = useState(false);
  const [indice, setIndice] = useState(0);
  const dialogoRef = useRef<HTMLDivElement>(null);
  const disparadores = useRef<(HTMLButtonElement | null)[]>([]);

  const cerrar = useCallback(() => {
    setAbierto(false);
    // Devuelve el foco a la miniatura que abrió el lightbox.
    disparadores.current[indice]?.focus();
  }, [indice]);

  const siguiente = useCallback(() => {
    setIndice((i) => (i + 1) % fotos.length);
  }, [fotos.length]);

  const anterior = useCallback(() => {
    setIndice((i) => (i - 1 + fotos.length) % fotos.length);
  }, [fotos.length]);

  useEffect(() => {
    if (!abierto) return;

    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") cerrar();
      else if (e.key === "ArrowRight") siguiente();
      else if (e.key === "ArrowLeft") anterior();
      else if (e.key === "Tab") {
        // Atrapa el foco dentro del diálogo.
        const foco = dialogoRef.current?.querySelectorAll<HTMLElement>(
          'button, [href], [tabindex]:not([tabindex="-1"])',
        );
        if (!foco || foco.length === 0) return;
        const primero = foco[0];
        const ultimo = foco[foco.length - 1];
        if (e.shiftKey && document.activeElement === primero) {
          e.preventDefault();
          ultimo.focus();
        } else if (!e.shiftKey && document.activeElement === ultimo) {
          e.preventDefault();
          primero.focus();
        }
      }
    }

    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    // Enfoca el botón de cerrar al abrir.
    const t = setTimeout(() => {
      dialogoRef.current
        ?.querySelector<HTMLButtonElement>("[data-cerrar]")
        ?.focus();
    }, 20);

    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
      clearTimeout(t);
    };
  }, [abierto, cerrar, siguiente, anterior]);

  function abrirEn(i: number) {
    setIndice(i);
    setAbierto(true);
  }

  const actual = fotos[indice];

  return (
    <>
      {/* Mosaico de miniaturas */}
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {fotos.map((foto, i) => (
          <li key={foto.url + i}>
            <button
              type="button"
              ref={(el) => {
                disparadores.current[i] = el;
              }}
              onClick={() => abrirEn(i)}
              className="group relative block aspect-square w-full overflow-hidden rounded-[var(--radius-md)] border border-border focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)]"
            >
              <Image
                src={foto.url}
                alt={foto.alt}
                fill
                sizes="(min-width: 1024px) 25vw, (min-width: 640px) 33vw, 50vw"
                className="object-cover transition-transform duration-500 ease-[var(--ease-out)] group-hover:scale-[1.05]"
              />
              <span className="sr-only">Ampliar: {foto.alt}</span>
            </button>
          </li>
        ))}
      </ul>

      {/* Lightbox */}
      {abierto && actual && (
        <div
          ref={dialogoRef}
          role="dialog"
          aria-modal="true"
          aria-label={`Imagen ${indice + 1} de ${fotos.length}: ${actual.alt}`}
          className="fixed inset-0 z-[var(--z-modal)] flex items-center justify-center bg-black/90 p-4"
        >
          {/* Fondo clicable para cerrar */}
          <button
            type="button"
            aria-label="Cerrar visor"
            className="absolute inset-0 h-full w-full cursor-default"
            onClick={cerrar}
            tabIndex={-1}
          />

          <button
            type="button"
            data-cerrar
            onClick={cerrar}
            aria-label="Cerrar visor"
            className="absolute right-4 top-4 z-10 inline-flex size-11 items-center justify-center rounded-[var(--radius-full)] bg-white/10 text-white transition-colors hover:bg-white/20"
          >
            <X className="size-6" aria-hidden="true" />
          </button>

          {fotos.length > 1 && (
            <>
              <button
                type="button"
                onClick={anterior}
                aria-label="Imagen anterior"
                className="absolute left-4 z-10 inline-flex size-12 items-center justify-center rounded-[var(--radius-full)] bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeft className="size-6" aria-hidden="true" />
              </button>
              <button
                type="button"
                onClick={siguiente}
                aria-label="Imagen siguiente"
                className="absolute right-4 top-1/2 z-10 inline-flex size-12 -translate-y-1/2 items-center justify-center rounded-[var(--radius-full)] bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRight className="size-6" aria-hidden="true" />
              </button>
            </>
          )}

          <figure className="relative z-[1] flex max-h-[85vh] max-w-5xl flex-col items-center">
            <div className="relative h-[70vh] w-[90vw] max-w-5xl">
              <Image
                src={actual.url}
                alt={actual.alt}
                fill
                sizes="90vw"
                className="object-contain"
                priority
              />
            </div>
            <figcaption className="mt-4 text-center text-[length:var(--font-size-sm)] text-white/80">
              {actual.alt}
              <span className="ml-2 text-white/50">
                ({indice + 1} / {fotos.length})
              </span>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
