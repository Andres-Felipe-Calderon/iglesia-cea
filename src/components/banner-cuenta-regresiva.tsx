import Image from "next/image";
import { ArrowRight, CalendarDays, MapPin, MessageCircle } from "lucide-react";
import type { Evento } from "@/lib/types";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";
import { Reveal } from "@/components/ui/reveal";
import { Brasas } from "@/components/fx/brasas";
import { CuentaRegresiva } from "@/components/fx/cuenta-regresiva";
import { Magnetico } from "@/components/fx/magnetico";
import { Parallax } from "@/components/fx/parallax";
import { cn, formatearFecha, formatearHora } from "@/lib/utils";

/**
 * Banner a todo el ancho para el evento marcado con «cuenta regresiva»
 * (p. ej. el campamento). Foto con parallax, nombre gigante, fecha y la
 * cuenta regresiva en vivo.
 */
export function BannerCuentaRegresiva({
  evento,
  enTarjeta = false,
}: {
  evento: Evento;
  /** true: tarjeta redondeada dentro de una sección clara (no a sangre). */
  enTarjeta?: boolean;
}) {
  // «Campamento Enraizados» → antetítulo «Campamento» y nombre «Enraizados».
  const partes = evento.titulo.split(" ");
  const nombre = partes.length > 1 ? partes.at(-1)! : evento.titulo;
  const antetitulo = partes.length > 1 ? partes.slice(0, -1).join(" ") : "Evento especial";

  const banner = (
    <section
      aria-labelledby={`banner-${evento.slug}`}
      className={cn(
        "superficie-noche grano relative isolate overflow-hidden",
        enTarjeta && "rounded-[var(--radius-xl)] shadow-lg",
      )}
    >
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {evento.imagen && (
          <Parallax intensidad={0.15} className="absolute -inset-y-[15%] inset-x-0">
            <Image
              src={evento.imagen.url}
              alt=""
              fill
              sizes="100vw"
              className="object-cover opacity-70"
            />
          </Parallax>
        )}
        <div className="absolute inset-0 bg-gradient-to-r from-cea-noche/95 via-cea-noche/55 to-cea-noche/10" />
        <div className="absolute inset-0 bg-gradient-to-t from-cea-noche via-transparent to-cea-noche/70" />
        <div className="orbe orbe-fuego bottom-[-14rem] right-[10%] size-[36rem]" />
        <Brasas densidad={34} />
      </div>

      <Container
        className={cn(
          "py-24 sm:py-28 lg:py-36",
          enTarjeta && "max-w-none py-14 sm:px-12 sm:py-16 lg:px-16 lg:py-20",
        )}
      >
        {/* Fila 1: antetítulo + nombre gigante a todo el ancho */}
        <Reveal>
          <p className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-fuego-1 backdrop-blur-md sm:text-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-1 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-fuego-1" />
            </span>
            Se viene · {antetitulo}
          </p>
        </Reveal>
        <Reveal delay={100}>
          <h2
            id={`banner-${evento.slug}`}
            className={cn(
              "mt-6 font-extrabold uppercase leading-[0.85] tracking-[-0.045em]",
              enTarjeta
                ? "text-[clamp(2.4rem,0.2rem+9vw,9rem)]"
                : "text-[clamp(2.6rem,0.4rem+10.5vw,11rem)]",
            )}
          >
            <span className="sr-only">{antetitulo} </span>
            <span className="texto-fuego">{nombre}</span>
          </h2>
        </Reveal>

        {/* Fila 2: descripción a la izquierda, cuenta regresiva a la derecha */}
        <div className="mt-10 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:items-end lg:gap-12">
          <Reveal delay={180} className="lg:col-span-5">
            <p className="max-w-xl text-[length:var(--font-size-lg)] leading-relaxed text-white/85">
              {evento.descripcion[0]}
            </p>
            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[length:var(--font-size-sm)] text-white/80">
              <li className="flex items-center gap-2">
                <CalendarDays className="size-4 text-fuego-1" aria-hidden="true" />
                <time dateTime={evento.inicio}>
                  {formatearFecha(evento.inicio, {
                    weekday: "long",
                    day: "numeric",
                    month: "long",
                    year: "numeric",
                  })}
                </time>
                · {formatearHora(evento.inicio)}
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="size-4 text-fuego-1" aria-hidden="true" />
                {evento.lugar}
              </li>
            </ul>
          </Reveal>

          <Reveal delay={250} className="lg:col-span-7">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-white/70">
              Faltan
            </p>
            <CuentaRegresiva destino={evento.inicio} />
            <div className="mt-8 flex flex-wrap gap-3">
              {evento.enlaceInscripcion && (
                <Magnetico>
                  <Button
                    href={evento.enlaceInscripcion}
                    external
                    variante="fuego"
                    tamano="lg"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    Reserva tu cupo
                  </Button>
                </Magnetico>
              )}
              <Button
                href={`/eventos/${evento.slug}`}
                variante="contorno-claro"
                tamano="lg"
              >
                Ver detalles
                <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );

  if (!enTarjeta) return banner;
  return (
    <div className="bg-background pt-16 sm:pt-20 lg:pt-28">
      <Container>
        <Reveal>{banner}</Reveal>
      </Container>
    </div>
  );
}
