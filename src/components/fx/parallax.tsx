"use client";

import { useEffect, useRef } from "react";
import { cn } from "@/lib/utils";

/**
 * Desplaza su contenido verticalmente a una fracción de la velocidad del
 * scroll. Solo transforma (no causa layout shift) y se desactiva con
 * prefers-reduced-motion.
 */
export function Parallax({
  children,
  intensidad = 0.12,
  className,
}: {
  children: React.ReactNode;
  intensidad?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let raf = 0;
    let activo = false;
    const actualizar = () => {
      const rect = el.parentElement?.getBoundingClientRect();
      if (rect) {
        const centro = rect.top + rect.height / 2 - window.innerHeight / 2;
        el.style.transform = `translate3d(0, ${(-centro * intensidad).toFixed(1)}px, 0)`;
      }
      raf = 0;
    };
    const onScroll = () => {
      if (activo && !raf) raf = requestAnimationFrame(actualizar);
    };
    const io = new IntersectionObserver(([e]) => {
      activo = e.isIntersecting;
      if (activo) onScroll();
    });
    io.observe(el.parentElement ?? el);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      io.disconnect();
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, [intensidad]);

  return (
    <div ref={ref} className={cn("will-change-transform", className)}>
      {children}
    </div>
  );
}
