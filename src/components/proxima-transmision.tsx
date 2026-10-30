"use client";

import { useEffect, useState } from "react";
import type { HorarioCulto } from "@/lib/types";
import { proximoCulto } from "@/lib/proximo-culto";
import { CuentaRegresiva } from "@/components/fx/cuenta-regresiva";
import { formatearFecha } from "@/lib/utils";

/**
 * Cuenta regresiva al próximo culto según los horarios semanales. La hora
 * actual solo existe en el cliente, así que se calcula tras el montaje.
 */
export function ProximaTransmision({ horarios }: { horarios: HorarioCulto[] }) {
  const [proximo, setProximo] = useState<ReturnType<typeof proximoCulto>>(null);

  useEffect(() => {
    const calcular = () => setProximo(proximoCulto(horarios, Date.now()));
    calcular();
    // Recalcula cada minuto para saltar al siguiente culto cuando empiece.
    const id = window.setInterval(calcular, 60_000);
    return () => window.clearInterval(id);
  }, [horarios]);

  return (
    <div>
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-fuego-1">
        Próxima transmisión
      </p>
      <p className="mt-2 min-h-[2.5em] font-display text-[clamp(1.25rem,1rem+1vw,1.75rem)] font-bold leading-tight text-white">
        {proximo ? (
          <>
            {proximo.horario.nombre}
            <span className="block text-base font-medium text-white/70 first-letter:uppercase">
              {formatearFecha(proximo.inicio.toISOString(), {
                weekday: "long",
                day: "numeric",
                month: "long",
              })}{" "}
              · {proximo.horario.hora}
            </span>
          </>
        ) : (
          <span className="text-white/60">Calculando…</span>
        )}
      </p>
      <div className="mt-6">
        <CuentaRegresiva destino={proximo?.inicio.toISOString()} />
      </div>
    </div>
  );
}
