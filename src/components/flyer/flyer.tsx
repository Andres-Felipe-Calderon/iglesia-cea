/* eslint-disable @next/next/no-img-element -- html-to-image necesita <img> simples */
import { forwardRef } from "react";

export type FormatoFlyer = "post" | "historia";
export type EstiloFlyer = "fuego" | "marco" | "cuenta";

export interface DatosFlyer {
  formato: FormatoFlyer;
  estilo: EstiloFlyer;
  foto?: string;
  eyebrow: string;
  titulo: string;
  /** YYYY-MM-DD */
  fecha: string;
  /** HH:mm */
  hora: string;
  lugar: string;
  frase: string;
}

export const MEDIDAS: Record<FormatoFlyer, { ancho: number; alto: number }> = {
  post: { ancho: 1080, alto: 1080 },
  historia: { ancho: 1080, alto: 1920 },
};

const NOCHE = "#12123f";
const FUEGO = "linear-gradient(100deg, #fcd84c, #eca81a 48%, #e0861c)";

/** «sábado 14 de noviembre» a partir de YYYY-MM-DD (sin desfase de zona). */
function fechaLarga(iso: string): string {
  if (!iso) return "";
  const [y, m, d] = iso.split("-").map(Number);
  return new Intl.DateTimeFormat("es-CO", { weekday: "long", day: "numeric", month: "long" }).format(
    new Date(y, m - 1, d),
  );
}

/** «6:30 p. m.» a partir de HH:mm. */
function horaCorta(hhmm: string): string {
  if (!hhmm) return "";
  const [h, min] = hhmm.split(":").map(Number);
  const sufijo = h >= 12 ? "p. m." : "a. m.";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(min).padStart(2, "0")} ${sufijo}`;
}

/** Días que faltan desde hoy hasta la fecha (0 = hoy). */
export function diasQueFaltan(iso: string, hoy = new Date()): number | null {
  if (!iso) return null;
  const [y, m, d] = iso.split("-").map(Number);
  const objetivo = new Date(y, m - 1, d).getTime();
  const base = new Date(hoy.getFullYear(), hoy.getMonth(), hoy.getDate()).getTime();
  return Math.round((objetivo - base) / 86_400_000);
}

const display = { fontFamily: "var(--font-bricolage), sans-serif" } as const;
const texto = { fontFamily: "var(--font-inter), sans-serif" } as const;

function Marca({ claro = true, tam = 64 }: { claro?: boolean; tam?: number }) {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: tam * 0.28 }}>
      <div
        style={{
          width: tam, height: tam, borderRadius: tam * 0.22, background: "#fff",
          padding: tam * 0.08, boxShadow: "0 10px 30px rgba(0,0,0,.35)",
        }}
      >
        <img src="/logo-cea.png" alt="" style={{ width: "100%", height: "100%", objectFit: "contain" }} />
      </div>
      <div style={{ lineHeight: 1 }}>
        <div style={{ ...display, fontWeight: 800, fontSize: tam * 0.42, color: claro ? "#fff" : NOCHE }}>
          Iglesia CEA
        </div>
        <div
          style={{
            ...texto, fontSize: tam * 0.16, letterSpacing: "0.2em", textTransform: "uppercase",
            marginTop: tam * 0.1, color: claro ? "rgba(255,255,255,.75)" : "#4d4d78",
          }}
        >
          Centro Evangelístico en Avivamiento
        </div>
      </div>
    </div>
  );
}

function Foto({ src, style }: { src?: string; style?: React.CSSProperties }) {
  if (!src) {
    return (
      <div
        style={{
          ...style, display: "grid", placeItems: "center",
          background: "repeating-linear-gradient(45deg, #23235e 0 24px, #1b1b4d 24px 48px)",
          color: "rgba(255,255,255,.55)", ...texto, fontSize: 30, fontWeight: 600,
        }}
      >
        Aquí va la foto
      </div>
    );
  }
  return <img src={src} alt="" style={{ ...style, objectFit: "cover" }} />;
}

function Detalles({ d, tam = 34 }: { d: DatosFlyer; tam?: number }) {
  const items = [
    d.fecha && { k: "fecha", t: fechaLarga(d.fecha) },
    d.hora && { k: "hora", t: horaCorta(d.hora) },
    d.lugar && { k: "lugar", t: d.lugar },
  ].filter(Boolean) as { k: string; t: string }[];
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: tam * 0.45 }}>
      {items.map((i) => (
        <span
          key={i.k}
          style={{
            ...texto, fontSize: tam, fontWeight: 600, color: "#fff",
            background: "rgba(255,255,255,.12)", border: "2px solid rgba(255,255,255,.22)",
            borderRadius: 999, padding: `${tam * 0.3}px ${tam * 0.7}px`, textTransform: "none",
          }}
        >
          <span style={{ color: "#fcd84c", marginRight: tam * 0.3 }}>●</span>
          <span style={{ display: "inline-block" }}>
            {i.k === "fecha" ? i.t.charAt(0).toUpperCase() + i.t.slice(1) : i.t}
          </span>
        </span>
      ))}
    </div>
  );
}

function Eyebrow({ t, tam = 30 }: { t: string; tam?: number }) {
  if (!t) return null;
  return (
    <div
      style={{
        ...texto, display: "inline-flex", alignItems: "center", gap: tam * 0.5,
        fontSize: tam, fontWeight: 700, letterSpacing: "0.22em", textTransform: "uppercase", color: "#fcd84c",
      }}
    >
      <span style={{ width: tam * 1.6, height: 3, background: "#fcd84c" }} />
      {t}
    </div>
  );
}

/** Tamaño del título según su largo, para que nunca se desborde. */
function tamTitulo(t: string, base: number) {
  const n = t.length;
  if (n <= 14) return base;
  if (n <= 24) return base * 0.8;
  if (n <= 36) return base * 0.64;
  return base * 0.52;
}

const Flyer = forwardRef<HTMLDivElement, { d: DatosFlyer }>(function Flyer({ d }, ref) {
  const { ancho, alto } = MEDIDAS[d.formato];
  const vertical = d.formato === "historia";
  const pad = 72;
  const base: React.CSSProperties = {
    width: ancho, height: alto, position: "relative", overflow: "hidden", background: NOCHE, color: "#fff",
  };

  // ------------------------------------------------------------- FUEGO
  if (d.estilo === "fuego" || d.estilo === "cuenta") {
    const faltan = d.estilo === "cuenta" ? diasQueFaltan(d.fecha) : null;
    return (
      <div ref={ref} style={base}>
        <Foto src={d.foto} style={{ position: "absolute", inset: 0, width: "100%", height: "100%" }} />
        <div
          style={{
            position: "absolute", inset: 0,
            background: `linear-gradient(180deg, rgba(18,18,63,.55) 0%, rgba(18,18,63,.05) 28%, rgba(18,18,63,.35) 52%, ${NOCHE} ${vertical ? "88%" : "96%"})`,
          }}
        />
        <div
          style={{
            position: "absolute", right: -220, bottom: -260, width: 760, height: 760, borderRadius: "50%",
            background: "radial-gradient(circle, rgba(236,168,26,.55), rgba(224,134,28,.2) 45%, transparent 70%)",
          }}
        />
        <div style={{ position: "absolute", top: pad, left: pad }}>
          <Marca />
        </div>

        {faltan !== null && faltan >= 0 && (
          <div
            style={{
              position: "absolute", top: pad, right: pad, textAlign: "center", borderRadius: 32,
              background: "rgba(18,18,63,.75)", border: "2px solid rgba(252,216,76,.6)", padding: "22px 30px",
            }}
          >
            <div style={{ ...texto, fontSize: 22, fontWeight: 700, letterSpacing: "0.2em", color: "#fcd84c" }}>
              {faltan === 0 ? "ES" : "FALTAN"}
            </div>
            <div style={{ ...display, fontSize: 96, fontWeight: 800, lineHeight: 0.95 }}>
              {faltan === 0 ? "HOY" : faltan}
            </div>
            {faltan > 0 && (
              <div style={{ ...texto, fontSize: 22, fontWeight: 700, letterSpacing: "0.2em" }}>
                {faltan === 1 ? "DÍA" : "DÍAS"}
              </div>
            )}
          </div>
        )}

        <div style={{ position: "absolute", left: pad, right: pad, bottom: vertical ? 220 : pad }}>
          <Eyebrow t={d.eyebrow} />
          <div
            style={{
              ...display, fontWeight: 800, textTransform: "uppercase", letterSpacing: "-0.035em",
              lineHeight: 0.9, marginTop: 20, fontSize: tamTitulo(d.titulo, vertical ? 150 : 128),
              backgroundImage: d.estilo === "cuenta" ? FUEGO : undefined,
              WebkitBackgroundClip: d.estilo === "cuenta" ? "text" : undefined,
              color: d.estilo === "cuenta" ? "transparent" : "#fff",
            }}
          >
            {d.titulo || "Título del evento"}
          </div>
          {d.frase && (
            <div style={{ ...texto, fontSize: 34, lineHeight: 1.35, color: "rgba(255,255,255,.85)", marginTop: 24, maxWidth: 900 }}>
              {d.frase}
            </div>
          )}
          <div style={{ marginTop: 34 }}>
            <Detalles d={d} />
          </div>
        </div>

        {vertical && (
          <div
            style={{
              position: "absolute", left: pad, right: pad, bottom: 90, ...texto, fontSize: 28,
              color: "rgba(255,255,255,.7)", display: "flex", justifyContent: "space-between",
            }}
          >
            <span>@iglesiacea</span>
            <span>Entrada libre · Toda la familia</span>
          </div>
        )}
      </div>
    );
  }

  // ------------------------------------------------------------- MARCO
  const fotoAlto = vertical ? 1000 : 600;
  return (
    <div ref={ref} style={base}>
      <div
        style={{
          position: "absolute", inset: 0,
          background:
            "radial-gradient(70% 45% at 10% 0%, rgba(61,61,146,.85), transparent 60%), radial-gradient(60% 40% at 100% 100%, rgba(236,168,26,.5), transparent 70%)",
        }}
      />
      <div style={{ position: "absolute", top: pad, left: pad, right: pad, display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <Marca tam={56} />
        <div style={{ ...texto, fontSize: 24, color: "rgba(255,255,255,.7)" }}>@iglesiacea</div>
      </div>
      <div
        style={{
          position: "absolute", top: pad + 96, left: pad, right: pad, height: fotoAlto, borderRadius: 40,
          overflow: "hidden", boxShadow: "0 0 0 6px rgba(236,168,26,.75), 0 30px 80px rgba(0,0,0,.45)",
        }}
      >
        <Foto src={d.foto} style={{ width: "100%", height: "100%" }} />
      </div>
      <div style={{ position: "absolute", left: pad, right: pad, top: pad + 96 + fotoAlto + (vertical ? 80 : 48) }}>
        <Eyebrow t={d.eyebrow} tam={26} />
        <div
          style={{
            ...display, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 0.95, marginTop: 14,
            fontSize: tamTitulo(d.titulo, vertical ? 120 : 84),
          }}
        >
          {d.titulo || "Título del evento"}
        </div>
        {d.frase && vertical && (
          <div style={{ ...texto, fontSize: 32, lineHeight: 1.35, color: "rgba(255,255,255,.85)", marginTop: 22 }}>
            {d.frase}
          </div>
        )}
        <div style={{ marginTop: vertical ? 36 : 24 }}>
          <Detalles d={d} tam={vertical ? 32 : 26} />
        </div>
      </div>
    </div>
  );
});

export default Flyer;
