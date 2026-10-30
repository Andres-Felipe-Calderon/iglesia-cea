import type { Metadata } from "next";
import {
  ArrowUpRight,
  Bell,
  HandHeart,
  Radio,
  Share2,
  Sparkles,
  MonitorPlay,
} from "lucide-react";
import {
  obtenerConfiguracion,
  obtenerPredicaciones,
  obtenerVideoEnVivoDeCanal,
} from "@/lib/data";
import { Container } from "@/components/ui/container";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { Brasas } from "@/components/fx/brasas";
import { BotonCompartir } from "@/components/boton-compartir";
import { PredicacionesLista } from "@/components/predicaciones-lista";
import { ProximaTransmision } from "@/components/proxima-transmision";
import { ReproductorEnVivo } from "@/components/reproductor-en-vivo";
import { ProgramacionSemanal } from "@/components/programacion-semanal";
import { siteConfig } from "@/lib/site-config";
import {
  embedEnVivo,
  embedEnVivoDeCanal,
  idDeYoutube,
  miniaturaEnVivo,
} from "@/lib/youtube";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "En vivo",
  description:
    "Sigue en vivo los cultos de Iglesia CEA desde donde estés y mira las predicaciones anteriores.",
  alternates: { canonical: "/en-vivo" },
};

/** Enlace de WhatsApp con un mensaje ya escrito. */
const whatsapp = (texto: string) =>
  `${siteConfig.whatsapp}?text=${encodeURIComponent(texto)}`;

export default async function EnVivoPage() {
  const [config, predicaciones] = await Promise.all([
    obtenerConfiguracion(),
    obtenerPredicaciones(),
  ]);

  const enVivo = Boolean(config.enVivo);

  // Qué reproducir, en orden: el enlace pegado para hoy; si no hay, el video
  // que el canal está transmitiendo ahora; como último recurso, el embed
  // genérico del canal.
  const idVideo =
    idDeYoutube(config.videoEnVivo) ??
    (enVivo && config.youtubeCanalId
      ? await obtenerVideoEnVivoDeCanal(config.youtubeCanalId)
      : null);
  const embed = idVideo
    ? embedEnVivo(idVideo)
    : config.youtubeCanalId
      ? embedEnVivoDeCanal(config.youtubeCanalId)
      : null;
  const mostrarReproductor = enVivo && embed;

  const acciones = [
    {
      titulo: "Pedir oración",
      detalle: "Escríbenos tu petición y oraremos por ti.",
      href: whatsapp("Hola, estoy viendo la transmisión y quiero pedir oración por: "),
      icono: HandHeart,
    },
    {
      titulo: "Es mi primera vez",
      detalle: "Queremos conocerte y acompañarte.",
      href: whatsapp("Hola, es mi primera vez viendo la transmisión de Iglesia CEA y quiero conocer más."),
      icono: Sparkles,
    },
  ];

  return (
    <>
      {/* ============ ESCENARIO: reproductor o próxima transmisión ============ */}
      <section className="superficie-noche grano relative isolate overflow-hidden">
        <div aria-hidden="true" className="absolute inset-0 -z-10">
          <div
            className={cn(
              "orbe -top-40 left-1/2 size-[44rem] -translate-x-1/2",
              enVivo ? "bg-[radial-gradient(circle,rgba(239,68,68,0.55)_0%,transparent_70%)]" : "orbe-azul",
            )}
          />
          <div className="orbe orbe-fuego -bottom-48 -right-20 size-[34rem]" />
          <Brasas densidad={24} />
        </div>

        <Container className="pb-20 pt-[calc(var(--header-h)+3.5rem)] sm:pb-24 lg:pb-28 lg:pt-[calc(var(--header-h)+5rem)]">
          {/* Título a todo el ancho */}
          <div>
            <div className="aparecer flex flex-wrap items-center gap-3">
              {enVivo ? (
                <span className="inline-flex items-center gap-2 rounded-[var(--radius-full)] bg-red-600 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(239,68,68,0.6)] sm:text-sm">
                  <span className="relative flex size-2.5">
                    <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
                    <span className="relative inline-flex size-2.5 rounded-full bg-white" />
                  </span>
                  En vivo ahora
                </span>
              ) : (
                <span className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-fuego-1 backdrop-blur-md sm:text-sm">
                  <Radio className="size-4" aria-hidden="true" />
                  Transmisión en vivo
                </span>
              )}
            </div>

            <h1
              className="aparecer mt-6 max-w-6xl text-[clamp(2.6rem,1.4rem+4.2vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white"
              style={{ animationDelay: "100ms" }}
            >
              {enVivo ? (
                <>
                  {config.enVivoTitulo || "Estamos"}{" "}
                  <span className="texto-fuego">en vivo</span>
                </>
              ) : (
                <>
                  La iglesia, <span className="texto-fuego">donde estés</span>
                </>
              )}
            </h1>
            <p
              className="aparecer mt-6 max-w-3xl text-[length:var(--font-size-lg)] leading-relaxed text-white/75"
              style={{ animationDelay: "200ms" }}
            >
              {enVivo
                ? "Bienvenido. Adora, ora y escucha la Palabra con nosotros. Si es tu primera vez, escríbenos: queremos conocerte."
                : "Si no puedes acompañarnos en el templo, conéctate a nuestras transmisiones y vive el culto desde casa, el trabajo o el hospital."}
            </p>
          </div>

          {/* Reproductor grande + acciones en columna angosta */}
          <div
            className="aparecer mt-12 grid gap-6 lg:grid-cols-12"
            style={{ animationDelay: "300ms" }}
          >
            <div className="lg:col-span-8">
              {mostrarReproductor ? (
                <div className="overflow-hidden rounded-[var(--radius-xl)] bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_30px_80px_-20px_rgba(239,68,68,0.45)]">
                  <ReproductorEnVivo
                    src={embed}
                    titulo={config.enVivoTitulo || "Transmisión en vivo de Iglesia CEA"}
                    poster={idVideo ? miniaturaEnVivo(idVideo) : undefined}
                  />
                </div>
              ) : (
                <div className="relative flex aspect-video min-h-[22rem] flex-col justify-center overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-10">
                  <div className="max-w-xl">
                    <ProximaTransmision horarios={config.horarios} />
                  </div>
                  {enVivo && !embed && (
                    // Encendieron «En vivo» pero falta el enlace de YouTube.
                    <p className="mt-6 text-sm text-white/70">
                      La transmisión está empezando. Si no aparece aquí, búscala en{" "}
                      <a
                        href={config.enlaceTransmision ?? siteConfig.instagram}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-semibold text-fuego-1 underline-offset-4 hover:underline"
                      >
                        nuestras redes
                      </a>
                      .
                    </p>
                  )}
                </div>
              )}
            </div>

            {/* Acciones: se estiran al alto del reproductor (3 filas iguales) */}
            {/* En desktop la lista va en posición absoluta: no aporta alto, así
                que la columna mide exactamente lo mismo que el reproductor. */}
            <div className="relative lg:col-span-4">
            <ul className="grid gap-3 sm:grid-cols-3 lg:absolute lg:inset-0 lg:grid-cols-1 lg:grid-rows-3">
              {acciones.map((a) => {
                const Icono = a.icono;
                return (
                  <li key={a.titulo} className="min-h-0">
                    <a
                      href={a.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group relative isolate flex h-full w-full min-h-0 items-center gap-4 overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.05] px-5 py-3 text-left transition-[background-color,border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-fuego-2/60 hover:bg-white/[0.08] hover:shadow-[var(--shadow-fuego)]"
                    >
                      <span
                        aria-hidden="true"
                        className="absolute -right-10 -top-10 -z-10 size-32 rounded-full bg-fuego-2/0 blur-2xl transition-colors duration-700 group-hover:bg-fuego-2/30"
                      />
                      <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-[image:var(--fuego-gradiente)] text-cea-noche shadow-[var(--shadow-fuego)] transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                        <Icono className="size-6" aria-hidden="true" />
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block truncate font-display text-lg font-bold leading-tight text-white">
                          {a.titulo}
                        </span>
                        <span className="mt-1 hidden text-sm leading-snug text-white/65 xl:block">
                          {a.detalle}
                        </span>
                      </span>
                      <ArrowUpRight
                        className="size-5 shrink-0 text-white/50 transition-[transform,color] duration-500 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fuego-1"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                );
              })}
              <li className="min-h-0">
                <BotonCompartir
                  titulo="Iglesia CEA en vivo"
                  texto="Acompáñame a ver el culto de Iglesia CEA en vivo"
                  className="group relative isolate flex h-full w-full min-h-0 items-center gap-4 overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.05] px-5 py-3 text-left transition-[background-color,border-color,transform,box-shadow] duration-500 hover:-translate-y-1 hover:border-fuego-2/60 hover:bg-white/[0.08] hover:shadow-[var(--shadow-fuego)]"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-white/10 text-fuego-1 ring-1 ring-white/15 transition-transform duration-500 group-hover:-rotate-6 group-hover:scale-110">
                    <Share2 className="size-6" aria-hidden="true" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate font-display text-lg font-bold leading-tight text-white">
                      Invita a alguien
                    </span>
                    <span className="mt-1 hidden text-sm leading-snug text-white/65 xl:block">
                      Comparte la transmisión por WhatsApp.
                    </span>
                  </span>
                </BotonCompartir>
              </li>
            </ul>
            </div>
          </div>

          {/* Programación y versículo: dos piezas separadas bajo el reproductor */}
          <div className="aparecer mt-6 grid gap-6 lg:grid-cols-12" style={{ animationDelay: "400ms" }}>
            <div className="lg:col-span-8">
              <ProgramacionSemanal horarios={config.horarios}>
                {config.youtubeCanal && (
                  <Button
                    href={`${config.youtubeCanal.replace(/\/$/, "")}?sub_confirmation=1`}
                    external
                    variante="claro"
                    tamano="sm"
                  >
                    <Bell className="size-4" aria-hidden="true" />
                    Suscríbete y recibe el aviso
                  </Button>
                )}
              </ProgramacionSemanal>
            </div>

            {config.versiculo && (
              <figure className="group relative isolate flex flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-fuego-2/30 bg-gradient-to-br from-fuego-2/15 via-cea-noche/60 to-cea-noche p-7 lg:col-span-4">
                <div
                  aria-hidden="true"
                  className="orbe orbe-fuego -right-24 -top-24 -z-10 size-64 opacity-60"
                />
                <span
                  aria-hidden="true"
                  className="texto-fuego -mb-6 -mt-3 block font-display text-[7rem] font-extrabold leading-none"
                >
                  “
                </span>
                <blockquote className="font-display text-[clamp(1.15rem,1rem+0.6vw,1.45rem)] font-semibold leading-snug text-white">
                  {config.versiculo.texto}
                </blockquote>
                <figcaption className="mt-6 flex items-center gap-3">
                  <span aria-hidden="true" className="h-px w-8 bg-fuego-1" />
                  <span className="text-xs font-bold uppercase tracking-[0.2em] text-fuego-1">
                    {config.versiculo.referencia}
                  </span>
                </figcaption>
              </figure>
            )}
          </div>
        </Container>
      </section>

      {/* ============ PREDICACIONES ANTERIORES ============ */}
      <Section tono="base" id="predicaciones">
        <Reveal>
          <SectionHeading
            eyebrow="Predicaciones"
            title="¿Te lo perdiste? Míralo aquí"
            description="Los mensajes anteriores, para verlos cuando puedas y compartirlos con quien los necesite."
          />
        </Reveal>
        <div className="mt-12">
          {predicaciones.length > 0 ? (
            <PredicacionesLista predicaciones={predicaciones} />
          ) : (
            <div className="rounded-[var(--radius-xl)] border border-dashed border-border bg-surface p-12 text-center">
              <MonitorPlay className="mx-auto size-10 text-muted-foreground" aria-hidden="true" />
              <p className="mt-4 font-display text-xl font-bold">
                Muy pronto encontrarás aquí las predicaciones
              </p>
              <p className="mt-2 text-muted-foreground">
                Mientras tanto, síguenos en{" "}
                <a
                  href={siteConfig.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-primary underline-offset-4 hover:underline"
                >
                  {siteConfig.instagramHandle}
                </a>
                .
              </p>
            </div>
          )}
        </div>
      </Section>
    </>
  );
}
