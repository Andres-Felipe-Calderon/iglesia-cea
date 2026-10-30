import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  Flame,
  MapPin,
  MessageCircle,
  PlayCircle,
} from "lucide-react";
import {
  obtenerAnuncios,
  obtenerAlbumes,
  obtenerConfiguracion,
  obtenerEventos,
  obtenerMinisterios,
} from "@/lib/data";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Button } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { AnnouncementCard } from "@/components/cards/announcement-card";
import { MinistryCard } from "@/components/cards/ministry-card";
import { JsonLd } from "@/components/json-ld";
import { Brasas } from "@/components/fx/brasas";
import { Contador } from "@/components/fx/contador";
import { Magnetico } from "@/components/fx/magnetico";
import { Marquee } from "@/components/fx/marquee";
import { Parallax } from "@/components/fx/parallax";
import { TitularRevelado } from "@/components/fx/titular-revelado";
import { BannerCuentaRegresiva } from "@/components/banner-cuenta-regresiva";
import { siteConfig } from "@/lib/site-config";
import { cn, formatearFecha, formatearHora } from "@/lib/utils";

const FRASES_MARQUEE = [
  "Evangelismo",
  "Niños",
  "Cultos",
  "Artes",
  "Jóvenes",
  "Oración",
  "Avivamiento",
];

// Mosaico de la galería: tamaños variados para romper la cuadrícula.
const SPANS_MOSAICO = [
  "col-span-2 row-span-2",
  "col-span-1 row-span-1",
  "col-span-1 row-span-2",
  "col-span-1 row-span-1",
  "col-span-2 row-span-1",
  "col-span-1 row-span-1",
];

/** Separa «7:00 p. m.» en número («7:00») y sufijo («p. m.»). */
function partirHora(hora: string): [string, string] {
  const m = hora.match(/^(\d{1,2}:\d{2})\s*(.*)$/);
  return m ? [m[1], m[2]] : [hora, ""];
}

/** Resalta con el degradado de fuego las palabras indicadas. */
function conFuego(texto: string, palabras: string[]) {
  const claves = palabras.map((p) => p.toLowerCase());
  return texto.split(" ").map((palabra, i) => {
    const limpia = palabra.toLowerCase().replace(/[.,;:!¡?¿«»]/g, "");
    return (
      <span key={i}>
        {claves.includes(limpia) ? (
          <span className="texto-fuego">{palabra}</span>
        ) : (
          palabra
        )}{" "}
      </span>
    );
  });
}

export default async function HomePage() {
  const [config, eventos, anuncios, albumes, ministerios] = await Promise.all([
    obtenerConfiguracion(),
    obtenerEventos(),
    obtenerAnuncios(),
    obtenerAlbumes(),
    obtenerMinisterios(),
  ]);

  // El evento con cuenta regresiva (p. ej. el campamento) va en su propio
  // banner; la agenda muestra los demás en orden cronológico.
  const eventoCuentaRegresiva = eventos.find((e) => e.cuentaRegresiva);
  const agenda = eventos
    .filter((e) => e !== eventoCuentaRegresiva)
    .sort((a, b) => a.inicio.localeCompare(b.inicio));
  const [eventoDestacado, ...otrosEventos] = agenda.slice(0, 3);
  const destacados = anuncios.filter((a) => a.destacado).slice(0, 2);
  const fotosMosaico = albumes
    .flatMap((album) =>
      album.fotos.map((foto) => ({
        ...foto,
        slug: album.slug,
        album: album.titulo,
      })),
    )
    .filter((f, i, arr) => arr.findIndex((o) => o.url === f.url) === i)
    .slice(0, SPANS_MOSAICO.length);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Church",
    name: `${config.nombre} — ${siteConfig.nombreCompleto}`,
    description: config.descripcion,
    url: siteConfig.url,
    address: config.direccion,
    telephone: config.telefono,
    email: config.correo,
    sameAs: config.redes.map((r) => r.url),
  };

  return (
    <>
      <JsonLd data={jsonLd} />

      {/* ============ HERO: pantalla completa, la Palabra encendida ============ */}
      <section className="superficie-noche grano relative isolate flex min-h-[100svh] flex-col overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <Image
            src={config.heroImagen.url}
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover opacity-45"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-cea-noche/70 via-cea-noche/40 to-cea-noche" />
          <div className="absolute inset-0 bg-gradient-to-r from-cea-noche/90 via-cea-noche/30 to-transparent" />
          <div className="orbe orbe-fuego bottom-[-18rem] left-[8%] size-[40rem]" />
          <div
            className="orbe orbe-oro right-[-8rem] top-[18%] size-[26rem]"
            style={{ animationDelay: "-3s" }}
          />
          <div
            className="orbe orbe-azul left-[-12rem] top-[-10rem] size-[34rem]"
            style={{ animationDelay: "-6s" }}
          />
          <Brasas />
        </div>

        <Container className="flex flex-1 flex-col justify-center pb-40 pt-[calc(var(--header-h)+3rem)] sm:pb-44">
          <p className="aparecer inline-flex w-fit items-center gap-2 rounded-[var(--radius-full)] border border-white/15 bg-white/5 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/85 backdrop-blur-md sm:text-sm">
            <Flame className="size-4 text-fuego-1" aria-hidden="true" />
            {siteConfig.nombreCompleto}
          </p>

          <TitularRevelado
            texto={config.lema}
            resaltar={["enciende", "fuego", "avivamiento"]}
            retrasoInicial={200}
            className="mt-7 max-w-5xl text-[length:var(--font-size-display)] font-extrabold leading-[0.92] tracking-[-0.04em] text-white"
          />

          <p
            className="aparecer mt-8 max-w-xl text-[length:var(--font-size-lg)] leading-relaxed text-white/75"
            style={{ animationDelay: "800ms" }}
          >
            {config.descripcion}
          </p>

          <div
            className="aparecer mt-10 flex flex-wrap items-center gap-3"
            style={{ animationDelay: "950ms" }}
          >
            <Magnetico>
              <Button href="#horarios" variante="fuego" tamano="lg">
                Planea tu visita
                <ArrowRight className="size-5" aria-hidden="true" />
              </Button>
            </Magnetico>
            <Button href="/contacto" variante="contorno-claro" tamano="lg">
              <MapPin className="size-5" aria-hidden="true" />
              Cómo llegar
            </Button>
            {config.enlaceTransmision && (
              <a
                href={config.enlaceTransmision}
                target="_blank"
                rel="noopener noreferrer"
                className="group ml-1 inline-flex min-h-12 items-center gap-2 px-2 font-semibold text-white/85 transition-colors hover:text-white"
              >
                <span className="relative grid size-9 place-items-center">
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 animate-ping rounded-full bg-fuego-2/40"
                  />
                  <PlayCircle
                    className="relative size-6 text-fuego-1"
                    aria-hidden="true"
                  />
                </span>
                Ver en vivo
              </a>
            )}
          </div>
        </Container>

        {/* Franja de horarios en vidrio, anclada al pie del hero */}
        <div
          className="aparecer absolute inset-x-0 bottom-0"
          style={{ animationDelay: "1100ms" }}
        >
          <Container className="pb-6 sm:pb-8">
            <div className="flex items-end justify-between gap-6">
              <ul className="grid flex-1 grid-cols-3 divide-x divide-white/10 overflow-hidden rounded-[var(--radius-lg)] border border-white/10 bg-white/[0.06] backdrop-blur-xl lg:max-w-3xl">
                {config.horarios.map((h) => (
                  <li
                    key={h.dia + h.hora}
                    className="px-3 py-3 sm:px-5 sm:py-4"
                  >
                    <p className="text-[0.65rem] font-semibold uppercase tracking-[0.16em] text-fuego-1 sm:text-xs">
                      {h.dia}
                    </p>
                    <p className="mt-1 font-display text-base font-bold text-white sm:text-xl">
                      {h.hora}
                    </p>
                    <p className="hidden text-xs text-white/60 sm:block">
                      {h.nombre}
                    </p>
                  </li>
                ))}
              </ul>
              <a
                href="#nosotros"
                className="hidden flex-col items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-white/60 transition-colors hover:text-white md:flex"
              >
                <span className="flex h-11 w-7 justify-center rounded-full border border-white/30 pt-2">
                  <span className="rueda-scroll block h-2 w-1 rounded-full bg-fuego-1" />
                </span>
                Descubre
              </a>
            </div>
          </Container>
        </div>
      </section>

      {/* ============ MARQUEE: lo que somos, en movimiento ============ */}
      <section
        aria-label="Ministerios y áreas de la iglesia"
        className="relative overflow-hidden bg-background py-10 sm:py-14"
      >
        <div className="-rotate-2 scale-105 bg-cea-azul py-5 text-white shadow-lg sm:py-6">
          <Marquee items={FRASES_MARQUEE} />
        </div>
      </section>

      {/* ============ QUIÉNES SOMOS + CONTADORES ============ */}
      <Section id="nosotros" className="pt-8 sm:pt-10 lg:pt-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center lg:gap-16">
          <div className="lg:col-span-6">
            <Reveal>
              <SectionHeading
                eyebrow="Quiénes somos"
                title={
                  <>
                    Una familia <span className="text-primary">encendida</span>{" "}
                    por la Palabra
                  </>
                }
                description="Somos una iglesia evangélica de avivamiento. Creemos que el encuentro con Dios transforma vidas, familias y ciudades, y por eso adoramos, oramos y salimos a compartir el evangelio."
              />
            </Reveal>
            <Reveal delay={120}>
              <dl className="mt-10 grid grid-cols-3 gap-4 border-t border-border pt-8">
                {[
                  { valor: 3, etiqueta: "Encuentros cada semana" },
                  {
                    valor: ministerios.length,
                    etiqueta: "Ministerios activos",
                  },
                  { valor: 1, etiqueta: "Propósito: avivamiento" },
                ].map((dato) => (
                  <div key={dato.etiqueta}>
                    <dt className="sr-only">{dato.etiqueta}</dt>
                    <dd className="font-display text-[clamp(2.5rem,1.8rem+3vw,4.5rem)] font-extrabold leading-none text-primary">
                      <Contador valor={dato.valor} />
                    </dd>
                    <dd
                      aria-hidden="true"
                      className="mt-2 text-[length:var(--font-size-sm)] font-medium text-muted-foreground"
                    >
                      {dato.etiqueta}
                    </dd>
                  </div>
                ))}
              </dl>
            </Reveal>
            <Reveal delay={200}>
              <div className="mt-10">
                <Button href="/nosotros" variante="primary" tamano="md">
                  Conoce nuestra historia
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>
          </div>

          {/* Collage con parallax */}
          <div className="relative lg:col-span-6">
            <Reveal>
              <div className="relative ml-auto aspect-[4/5] w-[82%] overflow-hidden rounded-[var(--radius-xl)] shadow-lg">
                <Parallax className="absolute -inset-y-[12%] inset-x-0">
                  <Image
                    src="https://images.unsplash.com/photo-1515168833906-d2a3b82b302a?auto=format&fit=crop&w=1000&h=1400&q=80"
                    alt="Congregación reunida escuchando la enseñanza"
                    fill
                    sizes="(min-width: 1024px) 40vw, 80vw"
                    className="object-cover"
                  />
                </Parallax>
              </div>
            </Reveal>
            <Reveal delay={150} className="absolute -bottom-8 left-0 w-[52%]">
              <div className="relative aspect-square overflow-hidden rounded-[var(--radius-xl)] border-[6px] border-background shadow-lg">
                <Parallax
                  intensidad={-0.08}
                  className="absolute -inset-y-[12%] inset-x-0"
                >
                  <Image
                    src="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=800&h=800&q=80"
                    alt="Jóvenes celebrando con los brazos en alto"
                    fill
                    sizes="(min-width: 1024px) 25vw, 50vw"
                    className="object-cover"
                  />
                </Parallax>
              </div>
            </Reveal>
            <div
              aria-hidden="true"
              className="absolute -top-6 left-[10%] grid size-24 place-items-center rounded-full bg-[image:var(--fuego-gradiente)] text-cea-noche shadow-[var(--shadow-fuego)] sm:size-28"
            >
              <Flame className="size-10 sm:size-12" />
            </div>
          </div>
        </div>
      </Section>

      {/* ============ HORARIOS: banda azul noche ============ */}
      <section
        id="horarios"
        className="superficie-noche grano relative isolate scroll-mt-20 overflow-hidden"
      >
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="orbe orbe-fuego -right-40 top-1/3 size-[30rem]" />
        </div>
        <Container className="py-20 sm:py-24 lg:py-32">
          <div className="grid gap-12 lg:grid-cols-12 lg:items-end">
            <Reveal className="lg:col-span-5">
              <SectionHeading
                claro
                eyebrow="Horarios"
                title={
                  <>
                    Hay un lugar para ti,{" "}
                    <span className="texto-fuego">cada semana</span>
                  </>
                }
                description="Ven tal y como eres. Si es tu primera vez, escríbenos y te recibimos en la puerta."
              />
            </Reveal>
            <ul className="grid gap-4 sm:grid-cols-3 lg:col-span-7">
              {config.horarios.map((h, i) => (
                <li key={h.dia + h.hora} className="h-full">
                  <Reveal delay={i * 110} className="h-full">
                  <div className="group @container relative h-full overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm transition-[border-color,background-color,transform] duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5 hover:border-fuego-2/60 hover:bg-white/[0.08]">
                    <div
                      aria-hidden="true"
                      className="absolute -right-12 -top-12 size-32 rounded-full bg-fuego-2/0 blur-2xl transition-colors duration-700 group-hover:bg-fuego-2/40"
                    />
                    <p className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-fuego-1">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      {h.dia}
                    </p>
                    <p className="mt-6 flex items-baseline gap-1.5 whitespace-nowrap font-display leading-none text-white">
                      <span className="text-[clamp(2rem,22cqi,3.25rem)] font-extrabold tracking-[-0.03em]">
                        {partirHora(h.hora)[0]}
                      </span>
                      <span className="text-[clamp(0.9rem,8cqi,1.25rem)] font-bold text-white/70">
                        {partirHora(h.hora)[1]}
                      </span>
                    </p>
                    <p className="mt-4 flex items-start gap-1.5 text-[clamp(0.8rem,6.5cqi,0.95rem)] leading-snug text-white/75">
                      <Clock className="mt-0.5 size-4 shrink-0" aria-hidden="true" />
                      {h.nombre}
                    </p>
                  </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
          <Reveal delay={200}>
            <p className="mt-10 flex flex-wrap items-center gap-x-4 gap-y-3 text-[length:var(--font-size-sm)] text-white/70">
              <span>El culto dominical requiere reserva previa.</span>
              <a
                href={siteConfig.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-fuego-1 underline-offset-4 hover:underline"
              >
                <MessageCircle className="size-4" aria-hidden="true" />
                Reservar por WhatsApp
              </a>
            </p>
          </Reveal>
        </Container>
      </section>

      {/* ============ EVENTO ESPECIAL CON CUENTA REGRESIVA ============ */}
      {eventoCuentaRegresiva && (
        <BannerCuentaRegresiva evento={eventoCuentaRegresiva} />
      )}

      {/* ============ PRÓXIMO EVENTO DESTACADO ============ */}
      {eventoDestacado && (
        <Section>
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                eyebrow="Agenda"
                title="Lo que viene"
                description="Reserva la fecha, invita a alguien y vive con nosotros cada encuentro."
              />
            </Reveal>
            <Button href="/eventos" variante="outline" tamano="sm">
              Todos los eventos
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>

          <Reveal className="mt-12">
            <article className="tarjeta-viva group grid overflow-hidden rounded-[var(--radius-xl)] border border-border bg-surface shadow-md lg:grid-cols-12">
              {eventoDestacado.imagen && (
                <div className="relative aspect-[16/10] overflow-hidden lg:col-span-7 lg:aspect-auto lg:min-h-[28rem]">
                  <Image
                    src={eventoDestacado.imagen.url}
                    alt={eventoDestacado.imagen.alt}
                    fill
                    sizes="(min-width: 1024px) 58vw, 100vw"
                    className="object-cover transition-transform duration-1000 ease-[var(--ease-out)] group-hover:scale-105"
                  />
                  <div className="absolute left-5 top-5 flex flex-col items-center rounded-[var(--radius-lg)] bg-white px-4 py-3 text-cea-noche shadow-lg">
                    <span className="font-display text-3xl font-extrabold leading-none">
                      {formatearFecha(eventoDestacado.inicio, {
                        day: "2-digit",
                      })}
                    </span>
                    <span className="mt-1 text-xs font-bold uppercase tracking-[0.16em] text-cea-azul">
                      {formatearFecha(eventoDestacado.inicio, {
                        month: "short",
                      })}
                    </span>
                  </div>
                </div>
              )}
              <div className="flex flex-col justify-center gap-5 p-8 sm:p-10 lg:col-span-5 lg:p-12">
                <span className="inline-flex w-fit items-center gap-2 rounded-[var(--radius-full)] bg-accent-soft px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-primary">
                  <span className="relative flex size-2">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-2 opacity-75" />
                    <span className="relative inline-flex size-2 rounded-full bg-fuego-2" />
                  </span>
                  Próximo evento
                </span>
                <h3 className="font-display text-[length:var(--font-size-2xl)] font-extrabold leading-[1]">
                  {eventoDestacado.titulo}
                </h3>
                <p className="text-[length:var(--font-size-base)] leading-relaxed text-muted-foreground">
                  {eventoDestacado.descripcion[0]}
                </p>
                <ul className="space-y-2 text-[length:var(--font-size-sm)] text-muted-foreground">
                  <li className="flex items-center gap-2">
                    <CalendarDays
                      className="size-4 text-primary"
                      aria-hidden="true"
                    />
                    <time dateTime={eventoDestacado.inicio}>
                      {formatearFecha(eventoDestacado.inicio, {
                        weekday: "long",
                        day: "numeric",
                        month: "long",
                      })}
                    </time>
                    · {formatearHora(eventoDestacado.inicio)}
                  </li>
                  <li className="flex items-center gap-2">
                    <MapPin
                      className="size-4 text-primary"
                      aria-hidden="true"
                    />
                    {eventoDestacado.lugar}
                  </li>
                </ul>
                <div className="pt-2">
                  <Button
                    href={`/eventos/${eventoDestacado.slug}`}
                    variante="primary"
                  >
                    Ver detalles
                    <ArrowRight className="size-4" aria-hidden="true" />
                    <span className="sr-only">
                      {" "}
                      de {eventoDestacado.titulo}
                    </span>
                  </Button>
                </div>
              </div>
            </article>
          </Reveal>

          {otrosEventos.length > 0 && (
            <ul className="mt-6 grid gap-4 md:grid-cols-2">
              {otrosEventos.map((evento, i) => (
                <li key={evento._id}>
                  <Reveal delay={i * 100}>
                    <Link
                      href={`/eventos/${evento.slug}`}
                      className="tarjeta-viva group flex items-center gap-5 rounded-[var(--radius-xl)] border border-border bg-surface p-4 pr-6 shadow-sm"
                    >
                      <div className="grid size-20 shrink-0 place-items-center rounded-[var(--radius-lg)] bg-cea-noche text-white">
                        <div className="text-center">
                          <p className="font-display text-2xl font-extrabold leading-none">
                            {formatearFecha(evento.inicio, { day: "2-digit" })}
                          </p>
                          <p className="mt-1 text-[0.65rem] font-bold uppercase tracking-[0.16em] text-fuego-1">
                            {formatearFecha(evento.inicio, { month: "short" })}
                          </p>
                        </div>
                      </div>
                      <div className="min-w-0 flex-1">
                        <h3 className="truncate font-display text-[length:var(--font-size-lg)] font-bold">
                          {evento.titulo}
                        </h3>
                        <p className="mt-1 truncate text-[length:var(--font-size-sm)] text-muted-foreground">
                          {formatearHora(evento.inicio)} · {evento.lugar}
                        </p>
                      </div>
                      <ArrowUpRight
                        className="size-6 shrink-0 text-muted-foreground transition-[transform,color] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary"
                        aria-hidden="true"
                      />
                    </Link>
                  </Reveal>
                </li>
              ))}
            </ul>
          )}
        </Section>
      )}

      {/* ============ MINISTERIOS ============ */}
      <Section tono="muted">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Ministerios"
            title="Encuentra tu lugar para servir"
            description="Cada don tiene un propósito. Conoce las áreas donde crecemos y servimos juntos."
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ministerios.map((m, i) => (
            <Reveal
              key={m._id}
              delay={i * 110}
              className={cn(i % 2 === 1 && "lg:translate-y-10")}
            >
              <MinistryCard ministerio={m} indice={i} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* ============ VERSÍCULO: la Palabra como fuego ============ */}
      {config.versiculo && (
        <section className="superficie-noche grano relative isolate overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 -z-10">
            <Parallax
              intensidad={0.18}
              className="absolute -inset-y-[20%] inset-x-0"
            >
              <Image
                src="https://images.unsplash.com/photo-1507692049790-de58290a4334?auto=format&fit=crop&w=2000&h=1300&q=75"
                alt=""
                fill
                sizes="100vw"
                className="object-cover opacity-30"
              />
            </Parallax>
            <div className="absolute inset-0 bg-gradient-to-b from-cea-noche via-cea-noche/60 to-cea-noche" />
            <div className="orbe orbe-fuego bottom-[-16rem] left-1/2 size-[42rem] -translate-x-1/2" />
            <Brasas densidad={30} />
          </div>
          <Container className="py-28 sm:py-36 lg:py-44">
            <Reveal>
              <figure className="mx-auto max-w-5xl text-center">
                <Flame
                  className="mx-auto size-12 text-fuego-1 drop-shadow-[0_0_24px_rgba(236,168,26,0.7)]"
                  aria-hidden="true"
                />
                <blockquote className="mt-8 font-display text-[clamp(2rem,1.3rem+3.4vw,4.5rem)] font-extrabold leading-[1.02] tracking-[-0.03em] text-white">
                  «{conFuego(config.versiculo.texto, ["fuego", "palabra"])}»
                </blockquote>
                <figcaption className="mt-8 text-sm font-semibold uppercase tracking-[0.24em] text-white/60">
                  {config.versiculo.referencia}
                </figcaption>
              </figure>
            </Reveal>
          </Container>
        </section>
      )}

      {/* ============ ANUNCIOS DESTACADOS ============ */}
      {destacados.length > 0 && (
        <Section>
          <div className="grid gap-12 lg:grid-cols-12">
            <Reveal className="lg:col-span-4">
              <div className="lg:sticky lg:top-28">
                <SectionHeading
                  eyebrow="Novedades"
                  title="Lo que está pasando en CEA"
                  description="Anuncios importantes de la vida de la iglesia, en un vistazo."
                />
                <Link
                  href="/anuncios"
                  className="group mt-8 inline-flex items-center gap-2 font-semibold text-primary"
                >
                  Ver todos los anuncios
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </Reveal>
            <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8">
              {destacados.map((anuncio, i) => (
                <Reveal key={anuncio._id} delay={i * 120}>
                  <AnnouncementCard anuncio={anuncio} />
                </Reveal>
              ))}
            </div>
          </div>
        </Section>
      )}

      {/* ============ GALERÍA EN MOSAICO ============ */}
      {fotosMosaico.length > 0 && (
        <Section tono="muted">
          <div className="flex flex-wrap items-end justify-between gap-6">
            <Reveal>
              <SectionHeading
                eyebrow="Galería"
                title="Momentos que nos marcan"
                description="Cultos, noches de alabanza, oración y familia."
              />
            </Reveal>
            <Button href="/galeria" variante="outline" tamano="sm">
              Ver galería completa
              <ArrowRight className="size-4" aria-hidden="true" />
            </Button>
          </div>
          <div className="mt-12 grid auto-rows-[9rem] grid-cols-2 gap-3 sm:auto-rows-[12rem] sm:gap-4 lg:grid-cols-4 lg:auto-rows-[14rem]">
            {fotosMosaico.map((foto, i) => (
              <Reveal
                key={foto.url}
                delay={i * 70}
                className={SPANS_MOSAICO[i]}
              >
                <Link
                  href={`/galeria/${foto.slug}`}
                  className="group relative block h-full overflow-hidden rounded-[var(--radius-lg)] bg-cea-noche"
                >
                  <Image
                    src={foto.url}
                    alt={foto.alt}
                    fill
                    sizes="(min-width: 1024px) 40vw, 50vw"
                    className="object-cover transition-[transform,opacity] duration-1000 ease-[var(--ease-out)] group-hover:scale-110 group-hover:opacity-70"
                  />
                  <span className="absolute inset-x-3 bottom-3 translate-y-2 rounded-[var(--radius-full)] bg-white/90 px-3 py-1.5 text-xs font-semibold text-cea-noche opacity-0 backdrop-blur transition-[opacity,transform] duration-500 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
                    {foto.album}
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Section>
      )}

      {/* ============ CTA FINAL + UBICACIÓN ============ */}
      <section className="superficie-noche grano relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div className="orbe orbe-fuego -left-40 bottom-[-12rem] size-[36rem]" />
          <div
            className="orbe orbe-azul right-[-10rem] top-[-8rem] size-[30rem]"
            style={{ animationDelay: "-5s" }}
          />
        </div>
        <Container className="py-24 sm:py-28 lg:py-36">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
            <Reveal className="lg:col-span-5">
              <p className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fuego-1">
                <span aria-hidden="true" className="h-px w-8 bg-fuego-1" />
                Da el primer paso
              </p>
              <h2 className="mt-5 text-[clamp(2.75rem,1.6rem+4vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white">
                Te esperamos este <span className="texto-fuego">domingo</span>
              </h2>
              <p className="mt-6 max-w-xl text-[length:var(--font-size-lg)] leading-relaxed text-white/70">
                Escríbenos por WhatsApp para reservar tu cupo o resolver
                cualquier duda. Nos encantará conocerte.
              </p>
              <div className="mt-10 flex flex-wrap gap-3">
                <Magnetico>
                  <Button
                    href={siteConfig.whatsapp}
                    external
                    variante="fuego"
                    tamano="lg"
                  >
                    <MessageCircle className="size-5" aria-hidden="true" />
                    Escríbenos por WhatsApp
                  </Button>
                </Magnetico>
                <Button
                  href={siteConfig.instagram}
                  external
                  variante="contorno-claro"
                  tamano="lg"
                >
                  Síguenos {siteConfig.instagramHandle}
                  <ArrowUpRight className="size-5" aria-hidden="true" />
                </Button>
              </div>
            </Reveal>

            <Reveal delay={150} className="lg:col-span-7">
              <div className="overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.05] shadow-lg backdrop-blur">
                {config.mapaEmbedUrl && (
                  <iframe
                    src={config.mapaEmbedUrl}
                    title={`Mapa de ubicación de ${config.nombre}`}
                    className="h-80 w-full grayscale-[25%] sm:h-[26rem] lg:h-[30rem]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                )}
                <div className="flex flex-wrap items-center justify-between gap-4 p-6">
                  <div className="flex items-start gap-3">
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-[image:var(--fuego-gradiente)] text-cea-noche">
                      <MapPin className="size-5" aria-hidden="true" />
                    </span>
                    <div>
                      <p className="font-display text-lg font-bold text-white">
                        {config.direccion}
                      </p>
                      <Link
                        href="/contacto"
                        className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-fuego-1 underline-offset-4 hover:underline"
                      >
                        Ver cómo llegar y contacto
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Link>
                    </div>
                  </div>
                  <Button
                    href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.direccion)}`}
                    external
                    variante="claro"
                    tamano="sm"
                  >
                    Abrir en Google Maps
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Button>
                </div>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>
    </>
  );
}
