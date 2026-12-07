"use client";

import { useEffect, useRef, useState } from "react";
import { toPng } from "html-to-image";
import { Download, ImagePlus, Loader2 } from "lucide-react";
import Flyer, { MEDIDAS, type DatosFlyer, type EstiloFlyer, type FormatoFlyer } from "./flyer";
import { cn } from "@/lib/utils";

export interface EventoParaFlyer {
  id: string;
  titulo: string;
  /** ISO */
  inicio: string;
  lugar: string;
  imagen?: string;
}

/** ISO → { fecha YYYY-MM-DD, hora HH:mm } en hora de Bogotá. */
function partesBogota(iso: string) {
  const f = new Intl.DateTimeFormat("en-CA", {
    timeZone: "America/Bogota", year: "numeric", month: "2-digit", day: "2-digit",
    hour: "2-digit", minute: "2-digit", hour12: false,
  }).formatToParts(new Date(iso));
  const p = (t: string) => f.find((x) => x.type === t)?.value ?? "";
  return { fecha: `${p("year")}-${p("month")}-${p("day")}`, hora: `${p("hour").replace("24", "00")}:${p("minute")}` };
}

const ESTILOS: { id: EstiloFlyer; nombre: string; detalle: string }[] = [
  { id: "fuego", nombre: "Fuego", detalle: "Foto completa, título grande" },
  { id: "marco", nombre: "Marco", detalle: "Foto enmarcada, info abajo" },
  { id: "cuenta", nombre: "Cuenta regresiva", detalle: "Con «faltan X días»" },
];

const campo =
  "w-full rounded-xl border border-white/15 bg-white/[0.06] px-3.5 py-2.5 text-sm text-white placeholder:text-white/35 focus:border-fuego-2 focus:outline-none";

export function EditorFlyer({ eventos }: { eventos: EventoParaFlyer[] }) {
  const [d, setD] = useState<DatosFlyer>({
    formato: "post",
    estilo: "fuego",
    eyebrow: "Te invitamos",
    titulo: "Encuentro de jóvenes",
    fecha: "",
    hora: "18:30",
    lugar: "Iglesia CEA",
    frase: "",
  });
  const [descargando, setDescargando] = useState(false);
  const [escala, setEscala] = useState(0.4);
  const marco = useRef<HTMLDivElement>(null);
  const lienzo = useRef<HTMLDivElement>(null);
  const { ancho, alto } = MEDIDAS[d.formato];

  const set = <K extends keyof DatosFlyer>(k: K, v: DatosFlyer[K]) => setD((x) => ({ ...x, [k]: v }));

  // La vista previa se escala al ancho disponible; el flyer real mide 1080 px.
  useEffect(() => {
    const el = marco.current;
    if (!el) return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth;
      const hMax = window.innerHeight * 0.78;
      setEscala(Math.min(w / ancho, hMax / alto));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, [ancho, alto]);

  function elegirFoto(e: React.ChangeEvent<HTMLInputElement>) {
    const archivo = e.target.files?.[0];
    if (!archivo) return;
    // La foto se lee en el propio navegador: no se sube a ningún servidor.
    const lector = new FileReader();
    lector.onload = () => set("foto", String(lector.result));
    lector.readAsDataURL(archivo);
  }

  function usarEvento(id: string) {
    const ev = eventos.find((x) => x.id === id);
    if (!ev) return;
    const { fecha, hora } = partesBogota(ev.inicio);
    setD((x) => ({ ...x, titulo: ev.titulo, fecha, hora, lugar: ev.lugar, foto: x.foto ?? ev.imagen }));
  }

  async function descargar() {
    if (!lienzo.current) return;
    setDescargando(true);
    try {
      const png = await toPng(lienzo.current, { width: ancho, height: alto, pixelRatio: 1, cacheBust: true });
      const a = document.createElement("a");
      const nombre = (d.titulo || "flyer").toLowerCase().normalize("NFD").replace(/[^\w]+/g, "-").replace(/^-|-$/g, "");
      a.download = `${nombre}-${d.formato}.png`;
      a.href = png;
      a.click();
    } catch {
      alert("No se pudo generar la imagen. Si usaste la foto de un evento, prueba subiendo la foto desde tu equipo.");
    } finally {
      setDescargando(false);
    }
  }

  return (
    <div className="grid gap-8 lg:grid-cols-[minmax(320px,420px)_1fr]">
      {/* ---------------- Formulario ---------------- */}
      <div className="space-y-6">
        <section>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-fuego-1">1 · Formato</p>
          <div className="grid grid-cols-2 gap-2">
            {(
              [
                { id: "post", n: "Post", s: "Cuadrado · Instagram" },
                { id: "historia", n: "Historia", s: "Vertical · Estados" },
              ] as { id: FormatoFlyer; n: string; s: string }[]
            ).map((f) => (
              <button
                key={f.id}
                type="button"
                onClick={() => set("formato", f.id)}
                className={cn(
                  "rounded-xl border p-3 text-left transition-colors",
                  d.formato === f.id ? "border-fuego-2 bg-fuego-2/15" : "border-white/15 hover:bg-white/5",
                )}
              >
                <span className="block font-display font-bold">{f.n}</span>
                <span className="text-xs text-white/60">{f.s}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-fuego-1">2 · Estilo</p>
          <div className="grid gap-2">
            {ESTILOS.map((e) => (
              <button
                key={e.id}
                type="button"
                onClick={() => set("estilo", e.id)}
                className={cn(
                  "flex items-center justify-between rounded-xl border px-3.5 py-2.5 text-left transition-colors",
                  d.estilo === e.id ? "border-fuego-2 bg-fuego-2/15" : "border-white/15 hover:bg-white/5",
                )}
              >
                <span className="font-display font-bold">{e.nombre}</span>
                <span className="text-xs text-white/60">{e.detalle}</span>
              </button>
            ))}
          </div>
        </section>

        <section>
          <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-fuego-1">3 · Foto</p>
          <label className="flex cursor-pointer items-center justify-center gap-2 rounded-xl border-2 border-dashed border-white/25 px-4 py-5 text-sm font-semibold text-white/80 hover:border-fuego-2 hover:text-white">
            <ImagePlus className="size-5" aria-hidden="true" />
            {d.foto ? "Cambiar foto" : "Subir foto de los jóvenes"}
            <input type="file" accept="image/*" className="sr-only" onChange={elegirFoto} />
          </label>
        </section>

        <section className="space-y-3">
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-fuego-1">4 · Información</p>
          {eventos.length > 0 && (
            <select className={campo} defaultValue="" onChange={(e) => usarEvento(e.target.value)} aria-label="Llenar con un evento">
              <option value="" disabled>
                Llenar con un evento del panel…
              </option>
              {eventos.map((ev) => (
                <option key={ev.id} value={ev.id} className="text-black">
                  {ev.titulo}
                </option>
              ))}
            </select>
          )}
          <input className={campo} value={d.eyebrow} onChange={(e) => set("eyebrow", e.target.value)} placeholder="Frase corta arriba (ej. Te invitamos)" />
          <input className={campo} value={d.titulo} onChange={(e) => set("titulo", e.target.value)} placeholder="Título del evento" />
          <div className="grid grid-cols-2 gap-2">
            <input type="date" className={campo} value={d.fecha} onChange={(e) => set("fecha", e.target.value)} aria-label="Fecha" />
            <input type="time" className={campo} value={d.hora} onChange={(e) => set("hora", e.target.value)} aria-label="Hora" />
          </div>
          <input className={campo} value={d.lugar} onChange={(e) => set("lugar", e.target.value)} placeholder="Lugar" />
          <textarea className={cn(campo, "min-h-20")} value={d.frase} onChange={(e) => set("frase", e.target.value)} placeholder="Frase o versículo (opcional)" />
        </section>

        <button
          type="button"
          onClick={descargar}
          disabled={descargando}
          className="boton-fuego brillo inline-flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-bold disabled:opacity-60"
        >
          {descargando ? <Loader2 className="size-5 animate-spin" aria-hidden="true" /> : <Download className="size-5" aria-hidden="true" />}
          {descargando ? "Generando…" : "Descargar imagen"}
        </button>
      </div>

      {/* ---------------- Vista previa ---------------- */}
      <div ref={marco} className="lg:sticky lg:top-6 lg:self-start">
        <div className="mx-auto overflow-hidden rounded-2xl shadow-2xl ring-1 ring-white/10" style={{ width: ancho * escala, height: alto * escala }}>
          <div style={{ transform: `scale(${escala})`, transformOrigin: "top left", width: ancho, height: alto }}>
            <Flyer ref={lienzo} d={d} />
          </div>
        </div>
        <p className="mt-3 text-center text-xs text-white/50">
          Vista previa · se descarga en {ancho} × {alto} px
        </p>
      </div>
    </div>
  );
}
