"use client";

import { useEffect, useRef } from "react";

interface Brasa {
  x: number;
  y: number;
  r: number;
  vy: number;
  vx: number;
  fase: number;
  vida: number;
  tono: number;
}

const TONOS = ["255,194,14", "247,148,29", "232,80,30"];

/**
 * Brasas que suben suavemente desde la base del contenedor (canvas).
 * - Decorativo: aria-hidden y sin eventos de puntero.
 * - Se pausa cuando la pestaña no está visible o el hero sale de pantalla.
 * - No se dibuja con prefers-reduced-motion.
 */
export function Brasas({ densidad = 46 }: { densidad?: number }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let ancho = 0;
    let alto = 0;
    let raf = 0;
    let visible = true;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    const cantidad = window.innerWidth < 640 ? Math.round(densidad * 0.5) : densidad;

    const nueva = (inicial: boolean): Brasa => ({
      x: Math.random() * ancho,
      y: inicial ? Math.random() * alto : alto + 10,
      r: Math.random() * 1.8 + 0.6,
      vy: Math.random() * 0.55 + 0.25,
      vx: (Math.random() - 0.5) * 0.25,
      fase: Math.random() * Math.PI * 2,
      vida: Math.random() * 0.6 + 0.4,
      tono: Math.floor(Math.random() * TONOS.length),
    });

    const ajustar = () => {
      const rect = canvas.getBoundingClientRect();
      ancho = rect.width;
      alto = rect.height;
      canvas.width = ancho * dpr;
      canvas.height = alto * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ajustar();

    const brasas = Array.from({ length: cantidad }, () => nueva(true));

    const dibujar = () => {
      ctx.clearRect(0, 0, ancho, alto);
      ctx.globalCompositeOperation = "lighter";
      for (let i = 0; i < brasas.length; i++) {
        const b = brasas[i];
        b.y -= b.vy;
        b.fase += 0.02;
        b.x += b.vx + Math.sin(b.fase) * 0.3;
        const progreso = 1 - b.y / alto;
        const alfa = Math.max(0, b.vida * (1 - progreso) * 0.9);
        if (b.y < -10 || alfa <= 0.01) {
          brasas[i] = nueva(false);
          continue;
        }
        const g = ctx.createRadialGradient(b.x, b.y, 0, b.x, b.y, b.r * 4);
        g.addColorStop(0, `rgba(${TONOS[b.tono]},${alfa})`);
        g.addColorStop(1, `rgba(${TONOS[b.tono]},0)`);
        ctx.fillStyle = g;
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r * 4, 0, Math.PI * 2);
        ctx.fill();
      }
      raf = requestAnimationFrame(dibujar);
    };

    const iniciar = () => {
      cancelAnimationFrame(raf);
      if (visible && !document.hidden) raf = requestAnimationFrame(dibujar);
    };

    const io = new IntersectionObserver(([entrada]) => {
      visible = entrada.isIntersecting;
      iniciar();
    });
    io.observe(canvas);

    const onVisibilidad = () => iniciar();
    document.addEventListener("visibilitychange", onVisibilidad);
    window.addEventListener("resize", ajustar);
    iniciar();

    return () => {
      cancelAnimationFrame(raf);
      io.disconnect();
      document.removeEventListener("visibilitychange", onVisibilidad);
      window.removeEventListener("resize", ajustar);
    };
  }, [densidad]);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
    />
  );
}
