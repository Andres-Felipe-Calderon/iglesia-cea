import Image from "next/image";
import Link from "next/link";
import type { Anuncio } from "@/lib/types";
import { formatearFecha } from "@/lib/utils";
import { Badge } from "@/components/ui/badge";

export function AnnouncementCard({ anuncio }: { anuncio: Anuncio }) {
  return (
    <article className="group flex flex-col overflow-hidden tarjeta-viva h-full rounded-[var(--radius-xl)] border border-border bg-surface shadow-sm">
      {anuncio.imagen && (
        <Link
          href={`/anuncios/${anuncio.slug}`}
          className="relative block aspect-[16/9] overflow-hidden"
          tabIndex={-1}
          aria-hidden="true"
        >
          <Image
            src={anuncio.imagen.url}
            alt={anuncio.imagen.alt}
            fill
            sizes="(min-width: 1024px) 33vw, 100vw"
            className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.06]"
          />
        </Link>
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        <div className="flex items-center gap-3">
          {anuncio.destacado && <Badge>Destacado</Badge>}
          <time
            dateTime={anuncio.fechaPublicacion}
            className="text-[length:var(--font-size-sm)] text-muted-foreground"
          >
            {formatearFecha(anuncio.fechaPublicacion)}
          </time>
        </div>
        <h3 className="font-display text-[length:var(--font-size-xl)] font-bold leading-tight">
          <Link
            href={`/anuncios/${anuncio.slug}`}
            className="transition-colors hover:text-primary"
          >
            {anuncio.titulo}
          </Link>
        </h3>
        <p className="text-[length:var(--font-size-sm)] text-muted-foreground line-clamp-3">
          {anuncio.resumen}
        </p>
        <div className="mt-auto pt-2">
          <Link
            href={`/anuncios/${anuncio.slug}`}
            className="inline-flex items-center gap-1 text-[length:var(--font-size-sm)] font-semibold text-primary underline-offset-4 hover:underline"
          >
            Leer más
            <span className="sr-only"> sobre {anuncio.titulo}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
