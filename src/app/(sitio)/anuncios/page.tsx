import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { obtenerAnuncios } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Badge } from "@/components/ui/badge";
import { formatearFecha } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Anuncios",
  description:
    "Novedades, avisos y comunicados de la comunidad de Iglesia CEA.",
  alternates: { canonical: "/anuncios" },
};

export default async function AnunciosPage() {
  const anuncios = await obtenerAnuncios();
  // Portada: el destacado más reciente (o el más reciente a secas).
  const portada = anuncios.find((a) => a.destacado) ?? anuncios[0];
  const resto = anuncios.filter((a) => a._id !== portada?._id);

  return (
    <>
      <PageHeader
        eyebrow="Novedades"
        title={
          <>
            Lo que está pasando en <span className="texto-fuego">CEA</span>
          </>
        }
        description="Avisos, comunicados y buenas noticias de la vida de la iglesia. Todo en un solo lugar."
        imagen="https://images.unsplash.com/photo-1445445290350-18a3b86e0b5a?auto=format&fit=crop&w=2000&h=1100&q=75"
        palabraGigante="Noticias"
      />

      <Section tono="base">
        {!portada ? (
          <p className="rounded-[var(--radius-xl)] border border-dashed border-border bg-surface p-12 text-center text-muted-foreground">
            Todavía no hay anuncios publicados.
          </p>
        ) : (
          <>
            {/* Portada editorial */}
            <Reveal>
              <article className="group grid overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-md lg:grid-cols-12">
                {portada.imagen && (
                  <Link
                    href={`/anuncios/${portada.slug}`}
                    tabIndex={-1}
                    aria-hidden="true"
                    className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[30rem]"
                  >
                    <Image
                      src={portada.imagen.url}
                      alt={portada.imagen.alt}
                      fill
                      priority
                      sizes="(min-width: 1024px) 58vw, 100vw"
                      className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-105"
                    />
                  </Link>
                )}
                <div className="flex flex-col justify-center p-8 sm:p-12 lg:col-span-5">
                  <div className="flex items-center gap-3">
                    <Badge>Destacado</Badge>
                    <time
                      dateTime={portada.fechaPublicacion}
                      className="text-[length:var(--font-size-sm)] text-muted-foreground"
                    >
                      {formatearFecha(portada.fechaPublicacion)}
                    </time>
                  </div>
                  <h2 className="mt-6 text-[clamp(2rem,1.4rem+2.6vw,3.5rem)] font-extrabold leading-[1] tracking-[-0.03em]">
                    <Link
                      href={`/anuncios/${portada.slug}`}
                      className="transition-colors hover:text-primary"
                    >
                      {portada.titulo}
                    </Link>
                  </h2>
                  <p className="mt-5 text-[length:var(--font-size-lg)] leading-relaxed text-muted-foreground">
                    {portada.resumen}
                  </p>
                  <Link
                    href={`/anuncios/${portada.slug}`}
                    className="group/link mt-8 inline-flex items-center gap-2 font-semibold text-primary"
                  >
                    Leer el anuncio
                    <ArrowRight
                      className="size-4 transition-transform duration-300 group-hover/link:translate-x-1"
                      aria-hidden="true"
                    />
                    <span className="sr-only"> {portada.titulo}</span>
                  </Link>
                </div>
              </article>
            </Reveal>

            {/* Lista tipo revista */}
            {resto.length > 0 && (
              <div className="mt-20 grid gap-10 lg:grid-cols-12">
                <div className="lg:col-span-3">
                  <div className="lg:sticky lg:top-28">
                    <p className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
                      Más anuncios
                    </p>
                    <p className="mt-3 text-[length:var(--font-size-sm)] text-muted-foreground">
                      {resto.length} {resto.length === 1 ? "publicación" : "publicaciones"} recientes.
                    </p>
                  </div>
                </div>
                <ol className="divide-y divide-border border-y border-border lg:col-span-9">
                  {resto.map((anuncio, i) => (
                    <li key={anuncio._id}>
                      <Reveal delay={i * 80}>
                        <Link
                          href={`/anuncios/${anuncio.slug}`}
                          className="group grid items-center gap-6 py-8 transition-colors sm:grid-cols-[auto_1fr_auto]"
                        >
                          <span
                            aria-hidden="true"
                            className="font-display text-5xl font-extrabold leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--border-strong)] group-hover:[-webkit-text-stroke:1.5px_var(--primary)]"
                          >
                            {String(i + 2).padStart(2, "0")}
                          </span>
                          <div className="min-w-0">
                            <time
                              dateTime={anuncio.fechaPublicacion}
                              className="text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground"
                            >
                              {formatearFecha(anuncio.fechaPublicacion)}
                            </time>
                            <h3 className="mt-2 font-display text-[length:var(--font-size-xl)] font-bold leading-tight transition-colors group-hover:text-primary">
                              {anuncio.titulo}
                            </h3>
                            <p className="mt-2 line-clamp-2 text-[length:var(--font-size-sm)] text-muted-foreground">
                              {anuncio.resumen}
                            </p>
                          </div>
                          <div className="flex items-center gap-5">
                            {anuncio.imagen && (
                              <div className="relative hidden h-24 w-36 overflow-hidden rounded-[var(--radius-lg)] md:block">
                                <Image
                                  src={anuncio.imagen.url}
                                  alt=""
                                  fill
                                  sizes="144px"
                                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                                />
                              </div>
                            )}
                            <span className="grid size-12 shrink-0 place-items-center rounded-full border border-border transition-[background-color,border-color,color,transform] duration-500 group-hover:-rotate-45 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                              <ArrowUpRight className="size-5" aria-hidden="true" />
                            </span>
                          </div>
                        </Link>
                      </Reveal>
                    </li>
                  ))}
                </ol>
              </div>
            )}
          </>
        )}
      </Section>
    </>
  );
}
