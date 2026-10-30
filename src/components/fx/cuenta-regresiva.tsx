"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

interface Restante {
  dias: number;
  horas: number;
  minutos: number;
  segundos: number;
}

function calcular(destino: number, ahora: number): Restante | null {
  const ms = destino - ahora;
  if (ms <= 0) return null;
  const s = Math.floor(ms / 1000);
  return {
    dias: Math.floor(s / 86400),
    horas: Math.floor((s % 86400) / 3600),
    minutos: Math.floor((s % 3600) / 60),
    segundos: s % 60,
  };
}

/**
 * Cuenta regresiva hasta `destino` (ISO). La hora actual solo se lee en el
 * cliente (no durante el prerender), así que el HTML inicial muestra «--»
 * y se completa al montar. Los lectores de pantalla reciben un resumen
 * por minuto (no cada segundo) para no saturarlos.
 */
export function CuentaRegresiva({
  destino,
  className,
}: {
  /** ISO de destino; si aún no se conoce, muestra «--». */
  destino?: string;
  className?: string;
}) {
  const [restante, setRestante] = useState<Restante | null | undefined>(
    undefined,
  );

  useEffect(() => {
    if (!destino) return;
    const objetivo = new Date(destino).getTime();
    const tick = () => setRestante(calcular(objetivo, Date.now()));
    tick();
    const id = window.setInterval(tick, 1000);
    return () => window.clearInterval(id);
  }, [destino]);

  if (restante === null) {
    return (
      <p
        className={cn(
          "font-display text-3xl font-extrabold text-white sm:text-4xl",
          className,
        )}
      >
        ¡Ya <span className="texto-fuego">comenzó</span>!
      </p>
    );
  }

  const unidades: { valor?: number; etiqueta: string }[] = [
    { valor: restante?.dias, etiqueta: "Días" },
    { valor: restante?.horas, etiqueta: "Horas" },
    { valor: restante?.minutos, etiqueta: "Minutos" },
    { valor: restante?.segundos, etiqueta: "Segundos" },
  ];

  // @container: los dígitos se dimensionan según el ancho disponible (cqi),
  // no el de la pantalla, para caber igual en un banner o en una columna.
  return (
    <div className={cn("@container", className)}>
      <p className="sr-only" aria-live="polite">
        {restante
          ? `Faltan ${restante.dias} días, ${restante.horas} horas y ${restante.minutos} minutos.`
          : ""}
      </p>
      <ol aria-hidden="true" className="grid grid-cols-4 gap-[clamp(0.375rem,2cqi,1rem)]">
        {unidades.map((u, i) => {
          const texto =
            u.valor === undefined
              ? "--"
              : String(u.valor).padStart(i === 0 ? 1 : 2, "0");
          return (
            <li
              key={u.etiqueta}
              className="relative min-w-0 overflow-hidden rounded-[var(--radius-lg)] border border-white/15 bg-white/[0.07] px-1 py-[clamp(0.75rem,4cqi,1.5rem)] text-center backdrop-blur-md"
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-1/2 h-px bg-white/10"
              />
              <span
                // La key fuerza el reinicio de la animación en cada cambio.
                key={texto}
                className="tic block font-display text-[clamp(1.5rem,10cqi,3.75rem)] font-extrabold leading-none tracking-[-0.02em] tabular-nums text-white"
              >
                {texto}
              </span>
              <span className="mt-2 block truncate text-[clamp(0.5rem,2.2cqi,0.7rem)] font-semibold uppercase tracking-[0.1em] text-fuego-1">
                {u.etiqueta}
              </span>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
