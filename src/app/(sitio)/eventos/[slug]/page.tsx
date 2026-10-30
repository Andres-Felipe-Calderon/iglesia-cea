import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CalendarDays, Clock, MapPin, ExternalLink } from "lucide-react";
import { obtenerEvento, obtenerEventos } from "@/lib/data";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { AddToCalendar } from "@/components/add-to-calendar";
import { CuentaRegresiva } from "@/components/fx/cuenta-regresiva";
import { JsonLd } from "@/components/json-ld";
import { formatearFecha, formatearHora } from "@/lib/utils";
import { siteConfig } from "@/lib/site-config";

export async function generateStaticParams() {
  const eventos = await obtenerEventos();
  return eventos.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata(
  props: PageProps<"/eventos/[slug]">,
): Promise<Metadata> {
  const { slug } = await props.params;
  const evento = await obtenerEvento(slug);
  if (!evento) return { title: "Evento no encontrado" };
  return {
    title: evento.titulo,
    description: evento.descripcion[0] ?? `Evento de ${siteConfig.name}`,
    alternates: { canonical: `/eventos/${evento.slug}` },
    openGraph: {
      title: evento.titulo,
      description: evento.descripcion[0] ?? "",
      images: evento.imagen ? [{ url: evento.imagen.url }] : undefined,
    },
  };
}

export default async function EventoDetalle(
  props: PageProps<"/eventos/[slug]">,
) {
  const { slug } = await props.params;
  const evento = await obtenerEvento(slug);
  if (!evento) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: evento.titulo,
    startDate: evento.inicio,
    endDate: evento.fin,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: evento.lugar,
    },
    description: evento.descripcion.join(" "),
    image: evento.imagen ? [evento.imagen.url] : undefined,
    organizer: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <>
      <JsonLd data={jsonLd} />
      <article>
        <Container className="py-10 lg:py-14">
          <Link
            href="/eventos"
            className="inline-flex items-center gap-2 text-[length:var(--font-size-sm)] font-medium text-muted-foreground transition-colors hover:text-primary"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver a eventos
          </Link>

          <div className="mt-8 grid gap-10 lg:grid-cols-12">
            {/* Contenido */}
            <div className="lg:col-span-7">
              <h1 className="text-[length:var(--font-size-3xl)] font-semibold leading-[1.05]">
                {evento.titulo}
              </h1>
              <div className="prose-measure mt-6 space-y-4 text-[length:var(--font-size-lg)] leading-relaxed text-muted-foreground">
                {evento.descripcion.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </div>

            {/* Panel de detalles */}
            <aside className="lg:col-span-5">
              {evento.imagen && (
                <div className="relative mb-6 aspect-[3/2] overflow-hidden rounded-[var(--radius-lg)] shadow-md">
                  <Image
                    src={evento.imagen.url}
                    alt={evento.imagen.alt}
                    fill
                    priority
                    sizes="(min-width: 1024px) 40vw, 100vw"
                    className="object-cover"
                  />
                </div>
              )}
              {evento.cuentaRegresiva && (
                <div className="superficie-noche grano relative isolate mb-6 overflow-hidden rounded-[var(--radius-xl)] p-6 shadow-lg">
                  <div
                    aria-hidden="true"
                    className="orbe orbe-fuego -z-10 -bottom-24 -right-16 size-[18rem]"
                  />
                  <p className="mb-4 text-xs font-bold uppercase tracking-[0.2em] text-fuego-1">
                    Faltan
                  </p>
                  <CuentaRegresiva destino={evento.inicio} />
                </div>
              )}
              <div className="rounded-[var(--radius-lg)] border border-border bg-surface p-6 shadow-sm">
                <h2 className="font-display text-[length:var(--font-size-lg)] font-semibold">
                  Detalles
                </h2>
                <dl className="mt-4 space-y-4 text-[length:var(--font-size-base)]">
                  <div className="flex items-start gap-3">
                    <CalendarDays
                      className="mt-0.5 size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">Fecha</dt>
                      <dd>{formatearFecha(evento.inicio)}</dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">Hora</dt>
                      <dd>
                        {formatearHora(evento.inicio)}
                        {evento.fin && ` – ${formatearHora(evento.fin)}`}
                      </dd>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 size-5 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="sr-only">Lugar</dt>
                      <dd>{evento.lugar}</dd>
                    </div>
                  </div>
                </dl>
                <div className="mt-6 flex flex-col gap-3">
                  <AddToCalendar
                    titulo={evento.titulo}
                    descripcion={evento.descripcion.join(" ")}
                    lugar={evento.lugar}
                    inicio={evento.inicio}
                    fin={evento.fin}
                  />
                  {evento.enlaceInscripcion && (
                    <Button href={evento.enlaceInscripcion} external>
                      Inscribirse
                      <ExternalLink className="size-4" aria-hidden="true" />
                    </Button>
                  )}
                </div>
              </div>
            </aside>
          </div>
        </Container>
      </article>
    </>
  );
}
