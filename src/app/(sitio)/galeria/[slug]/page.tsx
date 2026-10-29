import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { obtenerAlbum, obtenerAlbumes } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { GaleriaLightbox } from "@/components/galeria-lightbox";
import { formatearFecha } from "@/lib/utils";

export async function generateStaticParams() {
  const albumes = await obtenerAlbumes();
  return albumes.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(
  props: PageProps<"/galeria/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const album = await obtenerAlbum(slug);
  if (!album) return { title: "Álbum no encontrado" };
  return {
    title: album.titulo,
    description: `Galería: ${album.titulo}`,
    alternates: { canonical: `/galeria/${album.slug}` },
    openGraph: {
      title: album.titulo,
      images: album.portada ? [{ url: album.portada.url }] : undefined,
    },
  };
}

export default async function AlbumDetalle(
  props: PageProps<"/galeria/[slug]">,
) {
  const { slug } = await props.params;
  const album = await obtenerAlbum(slug);
  if (!album) notFound();

  return (
    <Container className="py-10 lg:py-14">
      <Link
        href="/galeria"
        className="inline-flex items-center gap-2 text-[length:var(--font-size-sm)] font-medium text-muted-foreground transition-colors hover:text-primary"
      >
        <ArrowLeft className="size-4" aria-hidden="true" />
        Volver a la galería
      </Link>

      <div className="mt-8">
        <p className="text-[length:var(--font-size-sm)] font-semibold uppercase tracking-wide text-primary">
          {formatearFecha(album.fecha)}
        </p>
        <h1 className="mt-2 text-[length:var(--font-size-3xl)] font-semibold leading-[1.05]">
          {album.titulo}
        </h1>
        <p className="mt-3 text-[length:var(--font-size-base)] text-muted-foreground">
          {album.fotos.length} fotos · Pulsa una imagen para ampliarla.
        </p>
      </div>

      <div className="mt-10">
        <GaleriaLightbox fotos={album.fotos} />
      </div>
    </Container>
  );
}
