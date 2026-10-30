import type { Metadata } from "next";
import {
  ArrowUpRight,
  Camera,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { obtenerConfiguracion } from "@/lib/data";
import { PageHeader } from "@/components/page-header";
import { Section } from "@/components/ui/section";
import { Reveal } from "@/components/ui/reveal";
import { Button } from "@/components/ui/button";
import { ContactForm } from "@/components/contact-form";
import { SocialLinks } from "@/components/social-links";
import { siteConfig } from "@/lib/site-config";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Contacto",
  description:
    "Escríbenos, visítanos o síguenos. Estamos para acompañarte en Iglesia CEA.",
  alternates: { canonical: "/contacto" },
};

export default async function ContactoPage() {
  const config = await obtenerConfiguracion();

  const accesos = [
    {
      titulo: "WhatsApp",
      detalle: "Escríbenos, te respondemos pronto",
      href: siteConfig.whatsapp,
      icono: MessageCircle,
      fuego: true,
    },
    {
      titulo: "Llámanos",
      detalle: config.telefono,
      href: `tel:${config.telefono.replace(/\s+/g, "")}`,
      icono: Phone,
      fuego: false,
    },
    {
      titulo: "Instagram",
      detalle: siteConfig.instagramHandle,
      href: siteConfig.instagram,
      icono: Camera,
      fuego: false,
    },
  ];

  return (
    <>
      <PageHeader
        eyebrow="Contacto"
        title={
          <>
            <span className="texto-fuego">Hablemos</span>, te estamos
            esperando
          </>
        }
        description="¿Tienes una pregunta, una petición de oración o quieres visitarnos? Nos encantaría saber de ti."
        imagen="https://images.unsplash.com/photo-1529333166437-7750a6dd5a70?auto=format&fit=crop&w=2000&h=1100&q=75"
        palabraGigante="Hola"
      />

      {/* Accesos rápidos: suben sobre la cabecera */}
      <div className="relative z-10 -mt-14 px-5 sm:px-8 lg:px-10">
        <ul className="mx-auto grid max-w-[75rem] gap-4 md:grid-cols-3">
          {accesos.map((a, i) => {
            const Icono = a.icono;
            const externo = a.href.startsWith("http");
            return (
              <li key={a.titulo}>
                <Reveal delay={i * 100}>
                  <a
                    href={a.href}
                    {...(externo ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={cn(
                      "group flex items-center gap-4 rounded-[var(--radius-xl)] p-6 shadow-lg transition-[transform,box-shadow] duration-500 ease-[var(--ease-out)] hover:-translate-y-1.5",
                      a.fuego
                        ? "boton-fuego"
                        : "border border-border bg-surface text-foreground hover:shadow-[var(--shadow-fuego)]",
                    )}
                  >
                    <span
                      className={cn(
                        "grid size-14 shrink-0 place-items-center rounded-full",
                        a.fuego ? "bg-cea-noche text-fuego-1" : "bg-accent-soft text-primary",
                      )}
                    >
                      <Icono className="size-6" aria-hidden="true" />
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block font-display text-xl font-extrabold">
                        {a.titulo}
                      </span>
                      <span
                        className={cn(
                          "block truncate text-sm",
                          a.fuego ? "text-cea-noche/80" : "text-muted-foreground",
                        )}
                      >
                        {a.detalle}
                      </span>
                    </span>
                    <ArrowUpRight
                      className="size-6 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                      aria-hidden="true"
                    />
                  </a>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </div>

      <Section tono="base">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Formulario */}
          <Reveal className="lg:col-span-7">
            <div className="h-full rounded-[var(--radius-xl)] border border-border bg-surface p-8 shadow-md sm:p-10">
              <h2 className="text-[length:var(--font-size-2xl)] font-extrabold leading-[1]">
                Escríbenos un mensaje
              </h2>
              <p className="mt-3 text-[length:var(--font-size-base)] text-muted-foreground">
                Completa el formulario y elige cómo prefieres enviarlo.
              </p>
              <div className="mt-8">
                <ContactForm correo={config.correo} telefono={config.telefono} />
              </div>
            </div>
          </Reveal>

          {/* Datos + horarios en tarjeta oscura */}
          <Reveal delay={120} className="lg:col-span-5">
            <div className="superficie-noche grano relative isolate h-full overflow-hidden rounded-[var(--radius-xl)] p-8 sm:p-10">
              <div aria-hidden="true" className="orbe orbe-fuego -z-10 -right-24 -top-24 size-[22rem]" />
              <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-fuego-1">
                Horarios
              </h2>
              <ul className="mt-6 space-y-5">
                {config.horarios.map((h) => (
                  <li key={h.dia + h.hora} className="flex items-baseline justify-between gap-4 border-b border-white/10 pb-5 last:border-0">
                    <span>
                      <span className="block font-display text-xl font-bold text-white">
                        {h.dia}
                      </span>
                      <span className="text-sm text-white/60">{h.nombre}</span>
                    </span>
                    <span className="flex items-center gap-1.5 whitespace-nowrap font-display text-xl font-extrabold text-white">
                      <Clock className="size-4 text-fuego-1" aria-hidden="true" />
                      {h.hora}
                    </span>
                  </li>
                ))}
              </ul>

              <h2 className="mt-10 font-display text-sm font-bold uppercase tracking-[0.2em] text-fuego-1">
                Datos
              </h2>
              <ul className="mt-5 space-y-4 text-white/80">
                <li className="flex items-start gap-3">
                  <MapPin className="mt-0.5 size-5 shrink-0 text-fuego-1" aria-hidden="true" />
                  {config.direccion}
                </li>
                <li className="flex items-start gap-3">
                  <Mail className="mt-0.5 size-5 shrink-0 text-fuego-1" aria-hidden="true" />
                  <a
                    href={`mailto:${config.correo}`}
                    className="break-words transition-colors hover:text-fuego-1"
                  >
                    {config.correo}
                  </a>
                </li>
              </ul>
              <SocialLinks redes={config.redes} claro className="mt-8 flex gap-3" />
            </div>
          </Reveal>
        </div>
      </Section>

      {/* Mapa a todo el ancho con tarjeta flotante */}
      {config.mapaEmbedUrl && (
        <section aria-label="Mapa de ubicación" className="relative">
          <iframe
            src={config.mapaEmbedUrl}
            title={`Mapa de ubicación de ${config.nombre}`}
            className="h-[32rem] w-full border-0 grayscale-[20%] lg:h-[36rem]"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
          <div className="pointer-events-none absolute inset-x-0 bottom-6 px-5 sm:px-8 lg:bottom-10 lg:px-10">
            <div className="pointer-events-auto mx-auto max-w-[75rem]">
              <div className="superficie-noche inline-flex flex-wrap items-center gap-5 rounded-[var(--radius-xl)] p-6 shadow-lg">
                <span className="grid size-12 shrink-0 place-items-center rounded-full bg-[image:var(--fuego-gradiente)] text-cea-noche">
                  <MapPin className="size-6" aria-hidden="true" />
                </span>
                <div>
                  <p className="text-xs font-semibold uppercase tracking-[0.16em] text-white/60">
                    Aquí estamos
                  </p>
                  <p className="font-display text-xl font-bold text-white">
                    {config.direccion}
                  </p>
                </div>
                <Button
                  href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(config.direccion)}`}
                  external
                  variante="fuego"
                  tamano="sm"
                >
                  Cómo llegar
                  <ArrowUpRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </div>
        </section>
      )}
    </>
  );
}
