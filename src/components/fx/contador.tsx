"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Número que cuenta desde 0 hasta `valor` cuando entra en pantalla.
 * El valor final se renderiza en el servidor (SEO y sin JS), y la
 * animación solo arranca en el cliente si no hay movimiento reducido.
 */
export function Contador({
  valor,
  prefijo = "",
  sufijo = "",
  duracion = 1800,
}: {
  valor: number;
  prefijo?: string;
  sufijo?: string;
  duracion?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [actual, setActual] = useState(valor);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    const io = new IntersectionObserver(
      ([entrada]) => {
        if (!entrada.isIntersecting) return;
        io.disconnect();
        const inicio = performance.now();
        const paso = (ahora: number) => {
          const t = Math.min(1, (ahora - inicio) / duracion);
          const suavizado = 1 - Math.pow(1 - t, 4);
          setActual(Math.round(valor * suavizado));
          if (t < 1) raf = requestAnimationFrame(paso);
        };
        setActual(0);
        raf = requestAnimationFrame(paso);
      },
      { threshold: 0.6 },
    );
    io.observe(el);
    return () => {
      io.disconnect();
      cancelAnimationFrame(raf);
    };
  }, [valor, duracion]);

  return (
    <span ref={ref} className="tabular-nums">
      {prefijo}
      {actual}
      {sufijo}
    </span>
  );
}
