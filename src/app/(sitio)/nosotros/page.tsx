import type { Metadata } from "next";
import Image from "next/image";
import { ArrowRight, Compass, Flame, MessageCircle, Target, UserRound } from "lucide-react";
import { obtenerConfiguracion, obtenerMinisterios } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/ui/section";
import { SectionHeading } from "@/components/ui/section-heading";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { MinistryCard } from "@/components/cards/ministry-card";
import { Parallax } from "@/components/fx/parallax";
import { Magnetico } from "@/components/fx/magnetico";
import { siteConfig } from "@/lib/site-config";
import {
  historia,
  vision,
  mision,
  creencias,
  equipoPastoral,
} from "@/lib/nosotros-data";

export const metadata: Metadata = {
  title: "Nosotros",
  description:
    "Conoce la historia, la visión, la misión y el equipo de Iglesia CEA — Centro Evangelístico en Avivamiento.",
  alternates: { canonical: "/nosotros" },
};

export default async function NosotrosPage() {
  const [config, ministerios] = await Promise.all([
    obtenerConfiguracion(),
    obtenerMinisterios(),
  ]);

  return (
    <>
      <PageHeader
        eyebrow="Nosotros"
        title={
          <>
            Una familia <span className="texto-fuego">encendida</span> por la
            Palabra
          </>
        }
        description={config.descripcion}
        imagen="https://images.unsplash.com/photo-1478147427282-58a87a120781?auto=format&fit=crop&w=2000&h=1100&q=75"
        palabraGigante="Familia"
      />

      {/* Historia: apertura editorial + foto con parallax */}
      <Section tono="base">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <Reveal>
              <SectionHeading eyebrow="Nuestra historia" title="Un hogar que crece" />
            </Reveal>
            <Reveal delay={100}>
              <p className="mt-8 font-display text-[clamp(1.5rem,1.2rem+1.2vw,2.25rem)] font-semibold leading-snug tracking-[-0.01em] text-foreground">
                {historia[0]}
              </p>
            </Reveal>
            <Reveal delay={180}>
              <div className="prose-measure mt-6 space-y-4 text-[length:var(--font-size-lg)] leading-relaxed text-muted-foreground">
                {historia.slice(1).map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            </Reveal>
          </div>
          <Reveal delay={150} className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden rounded-[var(--radius-xl)] shadow-lg">
              <Parallax className="absolute -inset-y-[12%] inset-x-0">
                <Image
                  src="https://images.unsplash.com/photo-1515168833906-d2a3b82b302a?auto=format&fit=crop&w=1000&h=1300&q=80"
                  alt="Congregación reunida escuchando la enseñanza"
                  fill
                  sizes="(min-width: 1024px) 40vw, 100vw"
                  className="object-cover"
                />
              </Parallax>
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-[var(--radius-lg)] bg-white/90 p-4 text-cea-noche backdrop-blur">
                <span className="grid size-10 shrink-0 place-items-center rounded-full bg-[image:var(--fuego-gradiente)]">
                  <Flame className="size-5" aria-hidden="true" />
                </span>
                <p className="text-sm font-semibold leading-snug">
                  {siteConfig.nombreCompleto}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Visión y misión: dos piezas con peso distinto */}
      <section className="bg-background pb-20 sm:pb-24 lg:pb-32">
        <Container>
          <div className="grid gap-5 lg:grid-cols-12">
            <Reveal className="lg:col-span-7">
              <div className="superficie-noche grano relative isolate h-full overflow-hidden rounded-[var(--radius-xl)] p-10 sm:p-14">
                <div
                  aria-hidden="true"
                  className="orbe orbe-fuego -z-10 -bottom-32 -right-24 size-[24rem]"
                />
                <Compass className="size-10 text-fuego-1" aria-hidden="true" />
                <h2 className="mt-8 text-[length:var(--font-size-xl)] font-extrabold text-white">
                  {vision.titulo}
                </h2>
                <p className="mt-4 font-display text-[clamp(1.4rem,1.1rem+1.2vw,2.1rem)] font-semibold leading-snug text-white/90">
                  {vision.texto}
                </p>
              </div>
            </Reveal>
            <Reveal delay={120} className="lg:col-span-5">
              <div className="h-full rounded-[var(--radius-xl)] bg-[image:var(--fuego-gradiente)] p-10 text-cea-noche sm:p-14">
                <Target className="size-10" aria-hidden="true" />
                <h2 className="mt-8 text-[length:var(--font-size-xl)] font-extrabold">
                  {mision.titulo}
                </h2>
                <p className="mt-4 text-[length:var(--font-size-lg)] font-medium leading-relaxed">
                  {mision.texto}
                </p>
              </div>
            </Reveal>
          </div>
        </Container>
      </section>

      {/* Creencias: encabezado fijo + lista numerada en contorno */}
      <Section tono="muted">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <SectionHeading
                  eyebrow="En qué creemos"
                  title="Lo que nos sostiene"
                  description="Nuestra fe se apoya en unas pocas convicciones centrales."
                />
              </Reveal>
            </div>
          </div>
          <ol className="divide-y divide-border border-y border-border lg:col-span-8">
            {creencias.map((c, i) => (
              <li key={c.titulo}>
                <Reveal delay={i * 80}>
                  <div className="group grid gap-4 py-8 sm:grid-cols-[6rem_1fr] sm:gap-8">
                    <span
                      aria-hidden="true"
                      className="font-display text-6xl font-extrabold leading-none text-transparent transition-colors duration-500 [-webkit-text-stroke:1.5px_var(--border-strong)] group-hover:[-webkit-text-stroke:1.5px_var(--primary)]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-display text-[length:var(--font-size-xl)] font-bold">
                        {c.titulo}
                      </h3>
                      <p className="mt-2 text-[length:var(--font-size-base)] leading-relaxed text-muted-foreground">
                        {c.texto}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
      </Section>

      {/* Ministerios */}
      <Section tono="base">
        <Reveal>
          <SectionHeading
            align="center"
            eyebrow="Ministerios"
            title="Encuentra tu lugar para servir"
          />
        </Reveal>
        <div className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {ministerios.map((m, i) => (
            <Reveal key={m._id} delay={i * 110}>
              <MinistryCard ministerio={m} indice={i} />
            </Reveal>
          ))}
        </div>
      </Section>

      {/* Equipo pastoral */}
      <Section tono="muted">
        <Reveal>
          <SectionHeading
            eyebrow="Equipo"
            title="Quienes nos acompañan"
            description="Un equipo al servicio de la iglesia."
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {equipoPastoral.map((m, i) => (
            <Reveal key={m.nombre + m.rol} delay={i * 100}>
              <div className="tarjeta-viva flex h-full flex-col items-center rounded-[var(--radius-xl)] border border-border bg-surface p-8 text-center shadow-sm">
                <span className="rounded-full bg-[image:var(--fuego-gradiente)] p-1">
                  <span
                    className="grid size-24 place-items-center rounded-full bg-surface text-primary"
                    aria-hidden="true"
                  >
                    <UserRound className="size-10" />
                  </span>
                </span>
                <p className="mt-6 font-display text-[length:var(--font-size-lg)] font-bold">
                  {m.nombre}
                </p>
                <p className="mt-1 text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {m.rol}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <section className="superficie-noche grano relative isolate overflow-hidden">
        <div aria-hidden="true" className="orbe orbe-fuego -z-10 -bottom-48 left-1/3 size-[36rem]" />
        <Container className="flex flex-col items-start gap-8 py-20 sm:py-24 lg:flex-row lg:items-center lg:justify-between">
          <h2 className="max-w-2xl text-[clamp(2.2rem,1.4rem+3.4vw,4.25rem)] font-extrabold leading-[0.98] tracking-[-0.035em] text-white">
            Conócenos en persona.{" "}
            <span className="texto-fuego">Te esperamos.</span>
          </h2>
          <div className="flex flex-wrap gap-3">
            <Magnetico>
              <Button href={siteConfig.whatsapp} external variante="fuego" tamano="lg">
                <MessageCircle className="size-5" aria-hidden="true" />
                Escríbenos
              </Button>
            </Magnetico>
            <Button href="/contacto" variante="contorno-claro" tamano="lg">
              Cómo llegar
              <ArrowRight className="size-5" aria-hidden="true" />
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
