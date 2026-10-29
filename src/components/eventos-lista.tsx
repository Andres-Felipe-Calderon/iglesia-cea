"use client";

import { useEffect, useMemo, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock,
  MapPin,
} from "lucide-react";
import type { Evento } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";
import { cn, formatearFecha, formatearHora } from "@/lib/utils";

type Pestana = "proximos" | "pasados";

/**
 * Agenda de eventos: el próximo evento va destacado a lo grande y el resto
 * se muestra como una línea de tiempo agrupada por mes. Los pasados se
 * muestran en una grilla compacta en blanco y negro que recupera el color
 * al pasar el cursor.
 *
 * La fecha actual se lee en un efecto (tras el montaje) para no evaluar
 * `Date.now()` durante el prerender del servidor.
 */
export function EventosLista({ eventos }: { eventos: Evento[] }) {
  const [pestana, setPestana] = useState<Pestana>("proximos");
  const [ahora, setAhora] = useState<number | null>(null);

  useEffect(() => {
    // Sincronización legítima con el entorno: la hora solo existe en el cliente.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setAhora(Date.now());
  }, []);

  const { proximos, pasados } = useMemo(() => {
    // Antes de montar (ahora === null) todo cuenta como próximo, para que el
    // HTML inicial tenga contenido.
    const ref = ahora ?? 0;
    const prox: Evento[] = [];
    const pas: Evento[] = [];
    for (const e of eventos) {
      const t = new Date(e.fin ?? e.inicio).getTime();
      if (t >= ref) prox.push(e);
      else pas.push(e);
    }
    prox.sort(
      (a, b) => new Date(a.inicio).getTime() - new Date(b.inicio).getTime(),
    );
    pas.sort(
      (a, b) => new Date(b.inicio).getTime() - new Date(a.inicio).getTime(),
    );
    return { proximos: prox, pasados: pas };
  }, [eventos, ahora]);

  const [destacado, ...resto] = proximos;

  // Agrupa la línea de tiempo por mes («diciembre 2026»).
  const porMes = useMemo(() => {
    const grupos = new Map<string, Evento[]>();
    for (const e of resto) {
      const clave = formatearFecha(e.inicio, {
        month: "long",
        year: "numeric",
      });
      grupos.set(clave, [...(grupos.get(clave) ?? []), e]);
    }
    return [...grupos.entries()];
  }, [resto]);

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filtrar eventos"
        className="inline-flex rounded-[var(--radius-full)] border border-border bg-surface p-1 shadow-sm"
      >
        {(
          [
            { id: "proximos", label: "Próximos", n: proximos.length },
            { id: "pasados", label: "Pasados", n: pasados.length },
          ] as const
        ).map((t) => (
          <button
            key={t.id}
            role="tab"
            aria-selected={pestana === t.id}
            onClick={() => setPestana(t.id)}
            className={cn(
              "inline-flex min-h-11 items-center gap-2 rounded-[var(--radius-full)] px-5 text-[length:var(--font-size-sm)] font-semibold transition-colors duration-[var(--duration-base)]",
              pestana === t.id
                ? "bg-primary text-primary-foreground"
                : "text-muted-foreground hover:text-foreground",
            )}
          >
            {t.label}
            <span
              className={cn(
                "grid min-w-6 place-items-center rounded-full px-1.5 text-xs",
                pestana === t.id ? "bg-white/20" : "bg-surface-muted",
              )}
            >
              {t.n}
            </span>
          </button>
        ))}
      </div>

      {pestana === "proximos" ? (
        proximos.length === 0 ? (
          <Vacio texto="No hay eventos próximos por ahora. ¡Vuelve pronto!" />
        ) : (
          <>
            {/* Próximo evento, a lo grande */}
            <Reveal className="mt-12">
              <article className="group relative isolate overflow-hidden rounded-[var(--radius-xl)] bg-cea-noche text-white shadow-lg">
                {destacado.imagen && (
                  <Image
                    src={destacado.imagen.url}
                    alt={destacado.imagen.alt}
                    fill
                    priority
                    sizes="100vw"
                    className="-z-10 object-cover opacity-60 transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-105"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-r from-cea-noche via-cea-noche/85 to-cea-noche/10"
                />
                <div className="grid gap-10 p-8 sm:p-12 lg:grid-cols-12 lg:items-end lg:p-16">
                  <div className="lg:col-span-8">
                    <span className="inline-flex items-center gap-2 rounded-[var(--radius-full)] bg-white/10 px-3 py-1 text-xs font-bold uppercase tracking-[0.16em] text-fuego-1 backdrop-blur">
                      <span className="relative flex size-2">
                        <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-1 opacity-75" />
                        <span className="relative inline-flex size-2 rounded-full bg-fuego-1" />
                      </span>
                      El próximo
                    </span>
                    <h2 className="mt-6 text-[clamp(2.4rem,1.5rem+4vw,5rem)] font-extrabold leading-[0.95] tracking-[-0.035em]">
                      {destacado.titulo}
                    </h2>
                    <p className="mt-5 max-w-xl text-[length:var(--font-size-lg)] leading-relaxed text-white/75">
                      {destacado.descripcion[0]}
                    </p>
                    <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-[length:var(--font-size-sm)] text-white/80">
                      <li className="flex items-center gap-2">
                        <Clock
                          className="size-4 text-fuego-1"
                          aria-hidden="true"
                        />
                        {formatearHora(destacado.inicio)}
                      </li>
                      <li className="flex items-center gap-2">
                        <MapPin
                          className="size-4 text-fuego-1"
                          aria-hidden="true"
                        />
                        {destacado.lugar}
                      </li>
                    </ul>
                    <Link
                      href={`/eventos/${destacado.slug}`}
                      className="brillo boton-fuego mt-9 inline-flex min-h-14 items-center gap-2 rounded-[var(--radius-full)] px-8 font-semibold"
                    >
                      Quiero ir
                      <ArrowRight className="size-5" aria-hidden="true" />
                      <span className="sr-only"> a {destacado.titulo}</span>
                    </Link>
                  </div>
                  <div className="lg:col-span-4 lg:justify-self-end">
                    <div className="inline-flex flex-col items-center rounded-[var(--radius-xl)] border border-white/15 bg-white/10 px-8 py-6 text-center backdrop-blur-md">
                      <span className="text-xs font-bold uppercase tracking-[0.2em] text-fuego-1">
                        {formatearFecha(destacado.inicio, { weekday: "long" })}
                      </span>
                      <span className="mt-2 font-display text-[clamp(4rem,3rem+4vw,7rem)] font-extrabold leading-[0.85]">
                        {formatearFecha(destacado.inicio, { day: "2-digit" })}
                      </span>
                      <span className="mt-2 font-display text-xl font-bold uppercase tracking-[0.12em]">
                        {formatearFecha(destacado.inicio, { month: "long" })}
                      </span>
                    </div>
                  </div>
                </div>
              </article>
            </Reveal>

            {/* Línea de tiempo */}
            {porMes.length > 0 && (
              <div className="mt-20">
                {porMes.map(([mes, lista]) => (
                  <section key={mes} className="mt-12 first:mt-0">
                    <h2 className="font-display text-sm font-bold uppercase tracking-[0.2em] text-primary">
                      {mes}
                    </h2>
                    <ol className="relative mt-6 border-l-2 border-border pl-8 sm:pl-12">
                      {lista.map((evento, i) => (
                        <li key={evento._id} className="relative pb-6">
                          <Reveal delay={i * 90}>
                            <span
                              aria-hidden="true"
                              className="absolute -left-[calc(2rem+7px)] top-10 size-3 rounded-full bg-[image:var(--fuego-gradiente)] ring-4 ring-background sm:-left-[calc(3rem+7px)]"
                            />
                            <Link
                              href={`/eventos/${evento.slug}`}
                              className="tarjeta-viva group grid items-center gap-6 rounded-[var(--radius-xl)] border border-border bg-surface p-5 shadow-sm sm:grid-cols-[auto_1fr_auto] sm:p-6"
                            >
                              <div className="flex items-baseline gap-2 sm:block sm:w-20 sm:text-center">
                                <p className="font-display text-5xl font-extrabold leading-none text-primary">
                                  {formatearFecha(evento.inicio, {
                                    day: "2-digit",
                                  })}
                                </p>
                                <p className="text-xs font-bold uppercase tracking-[0.16em] text-muted-foreground sm:mt-1">
                                  {formatearFecha(evento.inicio, {
                                    weekday: "short",
                                  })}
                                </p>
                              </div>
                              <div className="min-w-0">
                                <h3 className="font-display text-[length:var(--font-size-xl)] font-bold leading-tight transition-colors group-hover:text-primary">
                                  {evento.titulo}
                                </h3>
                                <p className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[length:var(--font-size-sm)] text-muted-foreground">
                                  <span className="inline-flex items-center gap-1.5">
                                    <Clock
                                      className="size-4"
                                      aria-hidden="true"
                                    />
                                    {formatearHora(evento.inicio)}
                                  </span>
                                  <span className="inline-flex items-center gap-1.5">
                                    <MapPin
                                      className="size-4"
                                      aria-hidden="true"
                                    />
                                    {evento.lugar}
                                  </span>
                                </p>
                              </div>
                              {evento.imagen && (
                                <div className="relative hidden h-24 w-36 overflow-hidden rounded-[var(--radius-lg)] sm:block">
                                  <Image
                                    src={evento.imagen.url}
                                    alt=""
                                    fill
                                    sizes="144px"
                                    className="object-cover transition-transform duration-700 group-hover:scale-110"
                                  />
                                </div>
                              )}
                            </Link>
                          </Reveal>
                        </li>
                      ))}
                    </ol>
                  </section>
                ))}
              </div>
            )}
          </>
        )
      ) : pasados.length === 0 ? (
        <Vacio texto="Aún no hay eventos pasados que mostrar." />
      ) : (
        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {pasados.map((evento, i) => (
            <Reveal key={evento._id} delay={(i % 3) * 90}>
              <Link
                href={`/eventos/${evento.slug}`}
                className="group relative block aspect-[4/3] overflow-hidden rounded-[var(--radius-xl)] bg-cea-noche"
              >
                {evento.imagen && (
                  <Image
                    src={evento.imagen.url}
                    alt={evento.imagen.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                    className="object-cover grayscale transition-[filter,transform] duration-700 group-hover:scale-105 group-hover:grayscale-0"
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-t from-cea-noche via-cea-noche/30 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-3 p-5 text-white">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-white/70">
                      <CalendarDays className="size-4" aria-hidden="true" />
                      {formatearFecha(evento.inicio)}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold">
                      {evento.titulo}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className="size-6 shrink-0 transition-transform duration-500 group-hover:-translate-y-1 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      )}
    </div>
  );
}

function Vacio({ texto }: { texto: string }) {
  return (
    <p className="mt-12 rounded-[var(--radius-xl)] border border-dashed border-border bg-surface p-12 text-center text-muted-foreground">
      {texto}
    </p>
  );
}
