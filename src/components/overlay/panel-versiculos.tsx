"use client";

import { useCallback, useEffect, useMemo } from "react";
import { ChevronLeft, ChevronRight, EyeOff, MonitorPlay } from "lucide-react";
import { useDatosOverlay } from "./use-datos-overlay";
import { emitirVersiculo, partirPasaje, useEstadoVersiculo } from "./canal-versiculo";
import { cn } from "@/lib/utils";

/**
 * Panel «Versículos» para usar como acoplable de navegador en OBS
 * (/overlay/control). Muestra los versículos preparados en el panel de
 * contenido y los pone en pantalla con un clic; los pasajes largos se
 * recorren por partes. Atajos: ← → cambian de parte, Esc oculta.
 */
export function PanelVersiculos() {
  const d = useDatosOverlay(5000);
  const estado = useEstadoVersiculo();

  const lista = useMemo(
    () => d.versiculos.map((v) => ({ ...v, partes: partirPasaje(v.texto) })),
    [d.versiculos],
  );

  const activo =
    estado?.visible
      ? lista.findIndex((v) => v.referencia === estado.referencia && v.partes.includes(estado.texto))
      : -1;

  const mostrar = useCallback(
    (i: number, parte = 1) => {
      const v = lista[i];
      if (!v) return;
      const p = Math.min(Math.max(parte, 1), v.partes.length);
      emitirVersiculo({
        visible: true,
        referencia: v.referencia,
        texto: v.partes[p - 1],
        parte: p,
        total: v.partes.length,
      });
    },
    [lista],
  );

  const ocultar = useCallback(() => emitirVersiculo({ visible: false }), []);

  // Atajos de teclado (con el panel enfocado).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") ocultar();
      if (!estado?.visible || activo < 0) return;
      if (e.key === "ArrowRight") mostrar(activo, estado.parte + 1);
      if (e.key === "ArrowLeft") mostrar(activo, estado.parte - 1);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [estado, activo, mostrar, ocultar]);

  return (
    <div className="flex h-full flex-col bg-cea-noche-2 text-white">
      {/* Estado actual */}
      <header className="border-b border-white/10 p-3">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-fuego-1">
          Versículos · en pantalla
        </p>
        {estado?.visible ? (
          <p className="mt-1 truncate font-display text-base font-bold">
            {estado.referencia}
            {estado.total > 1 && (
              <span className="ml-2 text-xs font-semibold text-white/55">
                parte {estado.parte}/{estado.total}
              </span>
            )}
          </p>
        ) : (
          <p className="mt-1 font-display text-base font-bold text-white/45">
            {estado ? "Ninguno (oculto)" : "Aún no se ha mostrado ninguno"}
          </p>
        )}
      </header>

      {/* Lista */}
      <ol className="flex-1 space-y-2 overflow-y-auto p-3">
        {lista.length === 0 && (
          <li className="rounded-lg border border-dashed border-white/20 p-4 text-center text-sm text-white/60">
            No hay versículos preparados. Agrégalos en el panel de contenido →
            «Pantallas de transmisión (OBS)».
          </li>
        )}
        {lista.map((v, i) => {
          const esActivo = i === activo;
          return (
            <li
              key={`${v.referencia}-${i}`}
              className={cn(
                "rounded-xl border p-3 transition-colors",
                esActivo
                  ? "border-fuego-2 bg-fuego-2/10 shadow-[0_0_0_1px_rgba(236,168,26,0.4)]"
                  : "border-white/10 bg-white/[0.04]",
              )}
            >
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0">
                  <p className="font-display text-sm font-bold">
                    <span className="mr-1.5 text-white/40">{i + 1}.</span>
                    {v.referencia}
                  </p>
                  <p className="mt-0.5 line-clamp-2 text-xs text-white/60">{v.texto}</p>
                </div>
                <button
                  type="button"
                  onClick={() => mostrar(i, 1)}
                  className={cn(
                    "inline-flex shrink-0 items-center gap-1 rounded-lg px-3 py-2 text-xs font-bold transition-transform active:scale-95",
                    esActivo ? "bg-white/15 text-white" : "boton-fuego",
                  )}
                >
                  <MonitorPlay className="size-3.5" aria-hidden="true" />
                  {esActivo ? "En pantalla" : "Mostrar"}
                </button>
              </div>
              {v.partes.length > 1 && (
                <div className="mt-2 flex flex-wrap gap-1">
                  {v.partes.map((_, p) => (
                    <button
                      key={p}
                      type="button"
                      onClick={() => mostrar(i, p + 1)}
                      className={cn(
                        "min-w-8 rounded-md px-2 py-1 text-xs font-bold",
                        esActivo && estado?.visible && estado.parte === p + 1
                          ? "bg-fuego-1 text-cea-noche"
                          : "bg-white/10 text-white/80 hover:bg-white/20",
                      )}
                      aria-label={`Mostrar parte ${p + 1} de ${v.partes.length}`}
                    >
                      {p + 1}
                    </button>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ol>

      {/* Controles */}
      <footer className="space-y-2 border-t border-white/10 p-3">
        {estado?.visible && estado.total > 1 && activo >= 0 && (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => mostrar(activo, estado.parte - 1)}
              disabled={estado.parte <= 1}
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-white/10 py-2.5 text-sm font-bold disabled:opacity-30"
            >
              <ChevronLeft className="size-4" aria-hidden="true" /> Anterior
            </button>
            <button
              type="button"
              onClick={() => mostrar(activo, estado.parte + 1)}
              disabled={estado.parte >= estado.total}
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-white/10 py-2.5 text-sm font-bold disabled:opacity-30"
            >
              Siguiente <ChevronRight className="size-4" aria-hidden="true" />
            </button>
          </div>
        )}
        <button
          type="button"
          onClick={ocultar}
          className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 py-2.5 text-sm font-bold hover:bg-white/10"
        >
          <EyeOff className="size-4" aria-hidden="true" /> Ocultar versículo
        </button>
        <p className="text-center text-[0.65rem] text-white/40">← → cambiar de parte · Esc ocultar</p>
      </footer>
    </div>
  );
}
