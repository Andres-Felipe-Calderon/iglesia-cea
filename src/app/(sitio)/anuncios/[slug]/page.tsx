import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import { obtenerAnuncio, obtenerAnuncios } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { Badge } from "@/components/ui/badge";
import { JsonLd } from "@/components/json-ld";
import { formatearFecha } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

export async function generateStaticParams() {
  const anuncios = await obtenerAnuncios();
  return anuncios.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata(
  props: PageProps<"/anuncios/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const anuncio = await obtenerAnuncio(slug);
  if (!anuncio) return { title: "Anuncio no encontrado" };
  return {
    title: anuncio.titulo,
    description: anuncio.resumen,
    alternates: { canonical: `/anuncios/${anuncio.slug}` },
    openGraph: {
      title: anuncio.titulo,
      description: anuncio.resumen,
      type: "article",
      images: anuncio.imagen ? [{ url: anuncio.imagen.url }] : undefined,
    },
  };
}

export default async function AnuncioDetalle(
  props: PageProps<"/anuncios/[slug]">,
) {
  const { slug } = await props.params;
  const anuncio = await obtenerAnuncio(slug);
  if (!anuncio) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: anuncio.titulo,
    datePublished: anuncio.fechaPublicacion,
    description: anuncio.resumen,
    image: anuncio.imagen ? [anuncio.imagen.url] : undefined,
    publisher: {
      "@type": "Organization",
      name: siteConfig.name,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article>
        <Container className="py-10 lg:py-14">
          <Link
            href="/anuncios"
            className="inline-flex items-center gap-2 text-[length:var(--font-size-sm)] font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver a anuncios
          </Link>

          <div className="mx-auto mt-8 max-w-3xl">
            <div className="flex items-center gap-3">
              {anuncio.destacado && <Badge>Destacado</Badge>}
              <time
                dateTime={anuncio.fechaPublicacion}
                className="text-[length:var(--font-size-sm)] text-muted-foreground"
              >
                {formatearFecha(anuncio.fechaPublicacion)}
              </time>
            </div>
            <h1 className="mt-4 text-[length:var(--font-size-3xl)] font-semibold leading-[1.08]">
              {anuncio.titulo}
            </h1>
            <p className="mt-5 text-[length:var(--font-size-lg)] leading-relaxed text-muted-foreground">
              {anuncio.resumen}
            </p>

            {anuncio.imagen && (
              <div className="relative mt-8 aspect-[16/9] overflow-hidden rounded-[var(--radius-lg)] shadow-md">
                <Image
                  src={anuncio.imagen.url}
                  alt={anuncio.imagen.alt}
                  fill
                  priority
                  sizes="(min-width: 768px) 768px, 100vw"
                  className="object-cover"
                />
              </div>
            )}

            <div className="mt-8 space-y-5 text-[length:var(--font-size-base)] leading-relaxed">
              {anuncio.cuerpo.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </div>
        </Container>
      </article>
    </>
  );
}
