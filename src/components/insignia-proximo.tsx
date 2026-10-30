"use client";

import { useEffect, useState } from "react";
import type { HorarioCulto } from "@/lib/types";
import { proximoCulto } from "@/lib/proximo-culto";

/**
 * Marca «Próximo» sobre la tarjeta del culto que viene. La hora actual solo
 * existe en el cliente, así que no se pinta nada hasta después del montaje.
 */
export function InsigniaProximo({
  horarios,
  indice,
  compacta = false,
}: {
  horarios: HorarioCulto[];
  indice: number;
  /** Solo texto dorado con punto (sin píldora), para espacios estrechos. */
  compacta?: boolean;
}) {
  const [esProximo, setEsProximo] = useState(false);

  useEffect(() => {
    const calcular = () => {
      const p = proximoCulto(horarios, Date.now());
      setEsProximo(p ? horarios.indexOf(p.horario) === indice : false);
    };
    calcular();
    const id = window.setInterval(calcular, 60_000);
    return () => window.clearInterval(id);
  }, [horarios, indice]);

  if (!esProximo) return null;
  if (compacta) {
    return (
      <span className="inline-flex items-center gap-1.5 text-[0.7rem] font-bold uppercase tracking-[0.16em] text-fuego-1">
        <span className="relative flex size-1.5">
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-1 opacity-70" />
          <span className="relative inline-flex size-1.5 rounded-full bg-fuego-1" />
        </span>
        Próximo
      </span>
    );
  }
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-[image:var(--fuego-gradiente)] px-3 py-1 text-[0.7rem] font-bold uppercase tracking-[0.14em] text-cea-noche shadow-[var(--shadow-fuego)]">
      <span className="relative flex size-1.5">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-cea-noche opacity-60" />
        <span className="relative inline-flex size-1.5 rounded-full bg-cea-noche" />
      </span>
      Próximo
    </span>
  );
}
