"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { ArrowLeft, ChevronLeft, ChevronRight, EyeOff, Music, Search } from "lucide-react";
import { useCanciones, type Cancion } from "./use-canciones";
import { emitirLetra, useEstadoLetra } from "./canal-letra";
import { cn } from "@/lib/utils";

/** Minúsculas y sin tildes, para buscar «senor» y encontrar «Señor». */
const plano = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "");

/**
 * Panel «Canciones» para usar como acoplable de navegador en OBS
 * (/overlay/canciones). Se elige la canción y cada estrofa se pone en
 * pantalla con un clic; la letra sale a la vez en «Letras · templo» y en
 * «Letras · transmisión». Atajos: ← → estrofa anterior/siguiente, Esc
 * oculta la letra.
 */
export function PanelCanciones() {
  const { culto, todas } = useCanciones();
  const estado = useEstadoLetra();
  const [abiertaId, setAbiertaId] = useState<string | null>(null);
  const [busqueda, setBusqueda] = useState("");

  const porId = useMemo(() => {
    const m = new Map<string, Cancion>();
    for (const c of [...todas, ...culto]) m.set(c._id, c);
    return m;
  }, [todas, culto]);

  const enPantalla = estado?.visible ? porId.get(estado.cancionId) : undefined;
  const abierta = abiertaId ? porId.get(abiertaId) : undefined;

  const mostrar = useCallback((c: Cancion, i: number) => {
    const d = c.diapositivas[i];
    if (!d) return;
    emitirLetra({
      visible: true,
      cancionId: c._id,
      titulo: c.titulo,
      etiqueta: d.etiqueta,
      texto: d.texto,
      indice: i,
      total: c.diapositivas.length,
    });
  }, []);

  const ocultar = useCallback(() => emitirLetra({ visible: false }), []);

  // Atajos de teclado (con el panel enfocado y fuera del buscador).
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement) return;
      if (e.key === "Escape") ocultar();
      const c = enPantalla ?? abierta;
      if (!c) return;
      const i = estado?.visible && enPantalla ? estado.indice : -1;
      if (e.key === "ArrowRight" || e.key === " " || e.key === "PageDown") {
        e.preventDefault();
        mostrar(c, Math.min(i + 1, c.diapositivas.length - 1));
      }
      if ((e.key === "ArrowLeft" || e.key === "PageUp") && i > 0) {
        e.preventDefault();
        mostrar(c, i - 1);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [estado, enPantalla, abierta, mostrar, ocultar]);

  const filtradas = useMemo(() => {
    const q = plano(busqueda.trim());
    if (!q) return todas;
    return todas.filter(
      (c) =>
        plano(c.titulo).includes(q) || c.diapositivas.some((d) => plano(d.texto).includes(q)),
    );
  }, [todas, busqueda]);

  return (
    <div className="flex h-full flex-col bg-cea-noche-2 text-white">
      {/* Estado actual */}
      <header className="border-b border-white/10 p-3">
        <p className="text-[0.65rem] font-bold uppercase tracking-[0.2em] text-fuego-1">
          Letras · en pantalla
        </p>
        {estado?.visible ? (
          <p className="mt-1 truncate font-display text-base font-bold">
            {estado.titulo}
            <span className="ml-2 text-xs font-semibold text-white/55">
              {estado.etiqueta || "Estrofa"} · {estado.indice + 1}/{estado.total}
            </span>
          </p>
        ) : (
          <p className="mt-1 font-display text-base font-bold text-white/45">
            {estado ? "Ninguna (solo fondo)" : "Aún no se ha mostrado ninguna"}
          </p>
        )}
      </header>

      {abierta ? (
        <>
          {/* Estrofas de la canción abierta */}
          <div className="flex items-center gap-2 border-b border-white/10 px-3 py-2">
            <button
              type="button"
              onClick={() => setAbiertaId(null)}
              className="grid size-8 shrink-0 place-items-center rounded-lg bg-white/10 hover:bg-white/20"
              aria-label="Volver a la lista de canciones"
            >
              <ArrowLeft className="size-4" aria-hidden="true" />
            </button>
            <p className="min-w-0 truncate font-display text-sm font-bold">{abierta.titulo}</p>
          </div>
          <ol className="flex-1 space-y-2 overflow-y-auto p-3">
            {abierta.diapositivas.map((d, i) => {
              const activa = estado?.visible && estado.cancionId === abierta._id && estado.indice === i;
              return (
                <li key={i}>
                  <button
                    type="button"
                    onClick={() => mostrar(abierta, i)}
                    className={cn(
                      "w-full rounded-xl border p-3 text-left transition-colors active:scale-[0.99]",
                      activa
                        ? "border-fuego-2 bg-fuego-2/15 shadow-[0_0_0_1px_rgba(236,168,26,0.4)]"
                        : "border-white/10 bg-white/[0.04] hover:bg-white/[0.08]",
                    )}
                  >
                    <p className="text-[0.65rem] font-bold uppercase tracking-[0.16em] text-fuego-1">
                      {i + 1}. {d.etiqueta || "Estrofa"}
                      {activa && <span className="ml-2 text-white">· en pantalla</span>}
                    </p>
                    <p className="mt-1 whitespace-pre-line text-xs leading-relaxed text-white/75">
                      {d.texto}
                    </p>
                  </button>
                </li>
              );
            })}
          </ol>
        </>
      ) : (
        <>
          {/* Lista de canciones */}
          <div className="border-b border-white/10 p-3">
            <label className="flex items-center gap-2 rounded-lg bg-white/10 px-3 py-2">
              <Search className="size-4 text-white/50" aria-hidden="true" />
              <input
                value={busqueda}
                onChange={(e) => setBusqueda(e.target.value)}
                placeholder="Buscar por título o letra"
                className="w-full bg-transparent text-sm outline-none placeholder:text-white/40"
              />
            </label>
          </div>
          <div className="flex-1 space-y-4 overflow-y-auto p-3">
            {!busqueda && culto.length > 0 && (
              <ListaCanciones titulo="Del culto de hoy" canciones={culto} enPantallaId={enPantalla?._id} abrir={setAbiertaId} />
            )}
            <ListaCanciones
              titulo={busqueda ? "Resultados" : "Todas"}
              canciones={filtradas}
              enPantallaId={enPantalla?._id}
              abrir={setAbiertaId}
            />
          </div>
        </>
      )}

      {/* Controles */}
      <footer className="space-y-2 border-t border-white/10 p-3">
        {estado?.visible && enPantalla && (
          <div className="grid grid-cols-2 gap-2">
            <button
              type="button"
              onClick={() => mostrar(enPantalla, estado.indice - 1)}
              disabled={estado.indice <= 0}
              className="inline-flex items-center justify-center gap-1 rounded-lg bg-white/10 py-2.5 text-sm font-bold disabled:opacity-30"
            >
              <ChevronLeft className="size-4" aria-hidden="true" /> Anterior
            </button>
            <button
              type="button"
              onClick={() => mostrar(enPantalla, estado.indice + 1)}
              disabled={estado.indice >= estado.total - 1}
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
          <EyeOff className="size-4" aria-hidden="true" /> Ocultar letra
        </button>
        <p className="text-center text-[0.65rem] text-white/40">← → cambiar de estrofa · Esc ocultar</p>
      </footer>
    </div>
  );
}

function ListaCanciones({
  titulo,
  canciones,
  enPantallaId,
  abrir,
}: {
  titulo: string;
  canciones: Cancion[];
  enPantallaId?: string;
  abrir: (id: string) => void;
}) {
  return (
    <section>
      <p className="mb-2 text-[0.65rem] font-bold uppercase tracking-[0.2em] text-white/45">{titulo}</p>
      {canciones.length === 0 ? (
        <p className="rounded-lg border border-dashed border-white/20 p-4 text-center text-sm text-white/60">
          No hay canciones. Agrégalas en el panel de contenido → «Canciones».
        </p>
      ) : (
        <ul className="space-y-1.5">
          {canciones.map((c) => (
            <li key={c._id}>
              <button
                type="button"
                onClick={() => abrir(c._id)}
                className={cn(
                  "flex w-full items-center gap-3 rounded-xl border px-3 py-2.5 text-left transition-colors",
                  c._id === enPantallaId
                    ? "border-fuego-2 bg-fuego-2/10"
                    : "border-white/10 bg-white/[0.04] hover:bg-white/[0.08]",
                )}
              >
                <Music className="size-4 shrink-0 text-fuego-1" aria-hidden="true" />
                <span className="min-w-0">
                  <span className="block truncate font-display text-sm font-bold">{c.titulo}</span>
                  <span className="block truncate text-xs text-white/50">
                    {c.autor ? `${c.autor} · ` : ""}
                    {c.diapositivas.length} estrofas
                  </span>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </section>
  );
}
