import Image from "next/image";
import Link from "next/link";
import { CalendarDays, MapPin, Clock } from "lucide-react";
import type { Evento } from "@/lib/types";
import { formatearFecha, formatearHora } from "@/lib/utils";

export function EventCard({
  evento,
  destacado = false,
}: {
  evento: Evento;
  destacado?: boolean;
}) {
  return (
    <article
      className={
        "group flex flex-col overflow-hidden tarjeta-viva h-full rounded-[var(--radius-xl)] border border-border bg-surface shadow-sm"
      }
    >
      {evento.imagen && (
        <Link
          href={`/eventos/${evento.slug}`}
          className="relative block aspect-[3/2] overflow-hidden"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={evento.imagen.url}
            alt={evento.imagen.alt}
            fill
            sizes={destacado ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
            className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-2 text-[length:var(--font-size-sm)] text-muted-foreground">
          <CalendarDays className="size-4 text-primary" aria-hidden="true" />
          <time dateTime={evento.inicio}>{formatearFecha(evento.inicio)}</time>
          <span aria-hidden="true">·</span>
          <Clock className="size-4 text-primary" aria-hidden="true" />
          <span>{formatearHora(evento.inicio)}</span>
        </div>
        <h3 className="font-display text-[length:var(--font-size-xl)] font-bold leading-tight">
          <Link
            href={`/eventos/${evento.slug}`}
            className="transition-colors hover:text-primary"
          >
            {evento.titulo}
          </Link>
        </h3>
        <p className="flex items-center gap-1.5 text-[length:var(--font-size-sm)] text-muted-foreground">
          <MapPin className="size-4 shrink-0 text-primary" aria-hidden="true" />
          {evento.lugar}
        </p>
        {evento.descripcion[0] && (
          <p className="text-[length:var(--font-size-sm)] text-muted-foreground line-clamp-2">
            {evento.descripcion[0]}
          </p>
        )}
        <div className="mt-auto pt-2">
          <Link
            href={`/eventos/${evento.slug}`}
            className="inline-flex items-center gap-1 text-[length:var(--font-size-sm)] font-semibold text-primary underline-offset-4 hover:underline"
          >
            Ver detalles
            <span className="sr-only"> de {evento.titulo}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
