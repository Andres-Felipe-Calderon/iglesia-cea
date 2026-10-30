"use client";

import { useEffect, useState } from "react";
import { CalendarDays } from "lucide-react";
import type { HorarioCulto } from "@/lib/types";
import { proximoCulto } from "@/lib/proximo-culto";
import { partirHora } from "@/components/tarjetas-horario";
import { cn } from "@/lib/utils";

/** «Faltan 1 d 5 h» / «Faltan 3 h 20 min» / «Faltan 12 min». */
function faltan(ms: number): string {
  const min = Math.max(0, Math.floor(ms / 60000));
  const d = Math.floor(min / 1440);
  const h = Math.floor((min % 1440) / 60);
  const m = min % 60;
  if (d > 0) return `Faltan ${d} d ${h} h`;
  if (h > 0) return `Faltan ${h} h ${m} min`;
  return `Faltan ${m} min`;
}

/**
 * Programación semanal como línea de tiempo: un punto por culto sobre una
 * línea, el próximo encendido en fuego con el tiempo que falta. La hora
 * actual solo existe en el cliente; antes de montar no se resalta ninguno.
 */
export function ProgramacionSemanal({
  horarios,
  children,
}: {
  horarios: HorarioCulto[];
  /** Acciones extra al pie (p. ej. botón de suscribirse). */
  children?: React.ReactNode;
}) {
  const [proximo, setProximo] = useState<{ indice: number; ms: number } | null>(null);

  useEffect(() => {
    const calcular = () => {
      const ahora = Date.now();
      const p = proximoCulto(horarios, ahora);
      setProximo(
        p ? { indice: horarios.indexOf(p.horario), ms: p.inicio.getTime() - ahora } : null,
      );
    };
    calcular();
    const id = window.setInterval(calcular, 30_000);
    return () => window.clearInterval(id);
  }, [horarios]);

  return (
    <section
      aria-label="Programación de transmisiones"
      className="flex h-full flex-col rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.05] p-6 backdrop-blur-md sm:p-8"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-fuego-1">
          <CalendarDays className="size-4" aria-hidden="true" />
          Programación en vivo
        </p>
        <p className="text-xs text-white/45">Hora de Colombia</p>
      </div>

      <ol className="relative mt-8 grid flex-1 content-center gap-8 sm:grid-cols-3 sm:gap-6">
        {/* Línea de tiempo que une los cultos (solo en columnas) */}
        <span
          aria-hidden="true"
          className="absolute left-0 right-0 top-[7px] hidden h-px bg-gradient-to-r from-white/5 via-white/20 to-white/5 sm:block"
        />
        {horarios.map((h, i) => {
          const esProximo = proximo?.indice === i;
          const [numero, sufijo] = partirHora(h.hora);
          return (
            <li key={h.dia + h.hora} className="relative">
              {/* Nodo de la línea */}
              <span aria-hidden="true" className="relative flex size-[15px] items-center justify-center">
                {esProximo && (
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-2/60" />
                )}
                <span
                  className={cn(
                    "relative size-[15px] rounded-full border-2 transition-colors duration-500",
                    esProximo
                      ? "border-fuego-1 bg-[image:var(--fuego-gradiente)] shadow-[0_0_18px_rgba(236,168,26,0.8)]"
                      : "border-white/30 bg-cea-noche",
                  )}
                />
              </span>

              <p
                className={cn(
                  "mt-5 text-xs font-bold uppercase tracking-[0.18em]",
                  esProximo ? "text-fuego-1" : "text-white/55",
                )}
              >
                {h.dia}
              </p>
              <p className="mt-2 flex items-baseline gap-1.5 whitespace-nowrap font-display leading-none">
                <span
                  className={cn(
                    "text-[clamp(2.1rem,1.7rem+1.2vw,2.9rem)] font-extrabold tracking-[-0.03em]",
                    esProximo ? "texto-fuego" : "text-white",
                  )}
                >
                  {numero}
                </span>
                {sufijo && <span className="text-sm font-bold text-white/55">{sufijo}</span>}
              </p>
              <p className="mt-2 text-sm text-white/75">{h.nombre}</p>
              <p
                className={cn(
                  "mt-3 inline-flex min-h-6 items-center rounded-full text-xs font-semibold",
                  esProximo && proximo
                    ? "bg-fuego-2/15 px-2.5 text-fuego-1 ring-1 ring-fuego-2/30"
                    : "text-transparent",
                )}
              >
                {esProximo && proximo ? faltan(proximo.ms) : "·"}
              </p>
            </li>
          );
        })}
      </ol>

      {children && <div className="mt-6">{children}</div>}
    </section>
  );
}
