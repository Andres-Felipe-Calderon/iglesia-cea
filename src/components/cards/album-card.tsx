import Image from "next/image";
import Link from "next/link";
import { Images } from "lucide-react";
import type { Album } from "@/lib/types";
import { formatearFecha } from "@/lib/utils";

export function AlbumCard({ album }: { album: Album }) {
  const portada = album.portada ?? album.fotos[0];
  return (
    <Link
      href={`/galeria/${album.slug}`}
      className="group relative block aspect-[4/3] overflow-hidden tarjeta-viva rounded-[var(--radius-xl)] border border-border bg-surface shadow-sm"
    >
      {portada && (
        <Image
          src={portada.url}
          alt={portada.alt}
          fill
          sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
          className="object-cover transition-transform duration-700 ease-[var(--ease-out)] group-hover:scale-[1.07]"
        />
      )}
      <div
        className="absolute inset-0 bg-gradient-to-t from-cea-noche/90 via-cea-noche/20 to-transparent"
        aria-hidden="true"
      />
      <div className="absolute inset-x-0 bottom-0 p-5 text-white">
        <p className="flex items-center gap-1.5 text-[length:var(--font-size-xs)] font-medium uppercase tracking-wide text-white/80">
          <Images className="size-4" aria-hidden="true" />
          {album.fotos.length} fotos · {formatearFecha(album.fecha)}
        </p>
        <h3 className="mt-1 font-display text-[length:var(--font-size-xl)] font-bold">
          {album.titulo}
        </h3>
      </div>
    </Link>
  );
}
