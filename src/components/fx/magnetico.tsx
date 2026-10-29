"use client";

import { useRef } from "react";

/**
 * Atrae sutilmente su contenido hacia el cursor (solo punteros finos,
 * sin movimiento reducido). Envuelve botones de llamada a la acción.
 */
export function Magnetico({
  children,
  fuerza = 0.25,
}: {
  children: React.ReactNode;
  fuerza?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);

  const habilitado = () =>
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function mover(e: React.PointerEvent<HTMLSpanElement>) {
    const el = ref.current;
    if (!el || !habilitado()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - (r.left + r.width / 2)) * fuerza;
    const y = (e.clientY - (r.top + r.height / 2)) * fuerza;
    el.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function soltar() {
    if (ref.current) ref.current.style.transform = "";
  }

  return (
    <span
      ref={ref}
      onPointerMove={mover}
      onPointerLeave={soltar}
      className="inline-flex transition-transform duration-300 ease-[var(--ease-out)]"
    >
      {children}
    </span>
  );
}
