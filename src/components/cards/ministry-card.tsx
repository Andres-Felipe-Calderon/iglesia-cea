import Image from "next/image";
import { UserRound } from "lucide-react";
import type { Ministerio } from "@/lib/types";

/**
 * Tarjeta inmersiva: foto vertical a sangre con el texto sobre un
 * degradado azul noche. Al hover la foto se acerca y la descripción sube.
 */
export function MinistryCard({
  ministerio,
  indice,
}: {
  ministerio: Ministerio;
  indice?: number;
}) {
  return (
    <article className="tarjeta-viva group relative isolate flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-[var(--radius-xl)] border border-transparent bg-cea-noche text-white shadow-md">
      {ministerio.imagen && (
        <Image
          src={ministerio.imagen.url}
          alt={ministerio.imagen.alt}
          fill
          sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
          className="-z-10 object-cover transition-transform duration-1000 ease-[var(--ease-out)] group-hover:scale-110"
        />
      )}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-gradient-to-t from-cea-noche via-cea-noche/55 to-transparent transition-opacity duration-700 group-hover:opacity-95"
      />
      {indice !== undefined && (
        <span
          aria-hidden="true"
          className="absolute left-6 top-5 font-display text-sm font-bold tracking-[0.2em] text-white/70"
        >
          {String(indice + 1).padStart(2, "0")}
        </span>
      )}
      <div className="p-6">
        <span
          aria-hidden="true"
          className="mb-4 block h-1 w-10 rounded-full bg-[image:var(--fuego-gradiente)] transition-all duration-700 group-hover:w-20"
        />
        <h3 className="font-display text-[length:var(--font-size-xl)] font-extrabold">
          {ministerio.nombre}
        </h3>
        <p className="mt-2 text-[length:var(--font-size-sm)] leading-relaxed text-white/80">
          {ministerio.descripcion}
        </p>
        <p className="mt-4 flex items-center gap-1.5 text-[length:var(--font-size-xs)] font-medium uppercase tracking-wide text-white/60">
          <UserRound className="size-4 text-fuego-1" aria-hidden="true" />
          {ministerio.lider}
        </p>
      </div>
    </article>
  );
}
