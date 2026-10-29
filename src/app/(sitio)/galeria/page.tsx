import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Images } from "lucide-react";
import { obtenerAlbumes } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { formatearFecha } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Galería",
  description:
    "Fotos de la vida de la comunidad de Iglesia CEA: cultos, eventos y momentos compartidos.",
  alternates: { canonical: "/galeria" },
};

export default async function GaleriaPage() {
  const albumes = await obtenerAlbumes();
  const totalFotos = albumes.reduce((n, a) => n + a.fotos.length, 0);

  return (
    <>
      <PageHeader
        eyebrow="Galería"
        title={
          <>
            Momentos que nos <span className="texto-fuego">marcan</span>
          </>
        }
        description="Cultos, noches de alabanza, oración y familia. Un recorrido por lo que vivimos juntos."
        imagen="https://images.unsplash.com/photo-1544427920-c49ccfb85579?auto=format&fit=crop&w=2000&h=1100&q=75"
        palabraGigante="Galería"
      >
        <dl className="flex gap-10">
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Álbumes
            </dt>
            <dd className="mt-1 font-display text-4xl font-extrabold text-white">
              {albumes.length}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-semibold uppercase tracking-[0.18em] text-white/60">
              Fotos
            </dt>
            <dd className="mt-1 font-display text-4xl font-extrabold text-white">
              {totalFotos}
            </dd>
          </div>
        </dl>
      </PageHeader>

      {/* Muro de álbumes sobre azul noche: las fotos brillan en oscuro. */}
      <section className="bg-cea-noche-2 text-white">
        <Container className="py-16 sm:py-20 lg:py-28">
          {albumes.length === 0 ? (
            <p className="rounded-[var(--radius-xl)] border border-dashed border-white/20 p-12 text-center text-white/70">
              Todavía no hay álbumes publicados.
            </p>
          ) : (
            <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {albumes.map((album, i) => {
                const portada = album.portada ?? album.fotos[0];
                const vistas = album.fotos.slice(1, 4);
                return (
                  <li key={album._id}>
                    <Reveal delay={(i % 3) * 100}>
                      <Link
                        href={`/galeria/${album.slug}`}
                        className="group relative block aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] bg-cea-noche ring-1 ring-white/10 transition-[box-shadow,transform] duration-700 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:shadow-[var(--shadow-fuego)]"
                      >
                        {portada && (
                          <Image
                            src={portada.url}
                            alt={portada.alt}
                            fill
                            sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                            className="object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-110"
                          />
                        )}
                        <div
                          aria-hidden="true"
                          className="absolute inset-0 bg-gradient-to-t from-cea-noche via-cea-noche/20 to-transparent"
                        />
                        <span className="absolute right-4 top-4 inline-flex items-center gap-1.5 rounded-[var(--radius-full)] bg-white/15 px-3 py-1.5 text-xs font-semibold backdrop-blur-md">
                          <Images className="size-4" aria-hidden="true" />
                          {album.fotos.length}
                        </span>
                        <div className="absolute inset-x-0 bottom-0 p-6">
                          {/* Vista previa de otras fotos al hover */}
                          {vistas.length > 0 && (
                            <div
                              aria-hidden="true"
                              className="mb-4 flex -space-x-3 opacity-0 transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 translate-y-3"
                            >
                              {vistas.map((f) => (
                                <span
                                  key={f.url}
                                  className="relative size-12 overflow-hidden rounded-full ring-2 ring-cea-noche"
                                >
                                  <Image src={f.url} alt="" fill sizes="48px" className="object-cover" />
                                </span>
                              ))}
                            </div>
                          )}
                          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-fuego-1">
                            {formatearFecha(album.fecha, { month: "long", year: "numeric" })}
                          </p>
                          <div className="mt-1 flex items-end justify-between gap-3">
                            <h2 className="font-display text-[length:var(--font-size-xl)] font-extrabold leading-tight">
                              {album.titulo}
                            </h2>
                            <ArrowUpRight
                              className="size-6 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                              aria-hidden="true"
                            />
                          </div>
                        </div>
                      </Link>
                    </Reveal>
                  </li>
                );
              })}
            </ul>
          )}
        </Container>
      </section>
    </>
  );
}
