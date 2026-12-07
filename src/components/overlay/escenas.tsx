"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import { CalendarDays, HandHeart, MapPin, MessageCircle } from "lucide-react";
import { useDatosOverlay } from "./use-datos-overlay";
import { partirPasaje, tamanoVersiculo, useEstadoVersiculo } from "./canal-versiculo";
import { lineas, tamanoLetra, useEstadoLetra, type EstadoLetra } from "./canal-letra";
import { proximoCulto } from "@/lib/proximo-culto";
import { formatearFecha, formatearHora } from "@/lib/utils";
import { CuentaRegresiva } from "@/components/fx/cuenta-regresiva";
import { Brasas } from "@/components/fx/brasas";
import { siteConfig } from "@/lib/site-config";

/*
 * Gráficos para OBS. Todo se mide en vw (1vw = 19,2 px en una fuente de
 * 1920×1080) para que escale exacto. Los «tercios inferiores» tienen fondo
 * transparente y se ponen encima de la cámara; los de pantalla completa
 * son escenas propias.
 */

// ------------------------------------------------------------ piezas comunes

function FondoMarca({ conBrasas = true }: { conBrasas?: boolean }) {
  return (
    <div aria-hidden="true" className="superficie-noche grano absolute inset-0 -z-10">
      <div className="orbe orbe-fuego bottom-[-20vw] left-[10%] size-[45vw]" />
      <div className="orbe orbe-azul left-[-12vw] top-[-12vw] size-[40vw]" style={{ animationDelay: "-4s" }} />
      <div className="orbe orbe-oro right-[-8vw] top-[20%] size-[28vw]" style={{ animationDelay: "-2s" }} />
      {conBrasas && <Brasas densidad={60} />}
    </div>
  );
}

function LogoFicha({ tamano }: { tamano: string }) {
  // El relleno se calcula sobre el tamaño de la ficha: un «p-[6%]» se mide
  // sobre el ancho del contenedor padre y aplastaba la imagen a 0 px.
  return (
    <span
      className="grid shrink-0 place-items-center overflow-hidden rounded-[18%] bg-white shadow-lg"
      style={{ width: tamano, height: tamano, padding: `calc(${tamano} * 0.08)` }}
    >
      <Image src="/logo-cea.png" alt="" width={150} height={150} priority className="h-full w-full object-contain" />
    </span>
  );
}

function Marca({ tamano = "4.2vw" }: { tamano?: string }) {
  return (
    <div className="flex items-center gap-[1vw]">
      <LogoFicha tamano={tamano} />
      <div className="leading-none">
        <p className="font-display text-[2vw] font-extrabold tracking-tight">Iglesia CEA</p>
        <p className="mt-[0.4vw] text-[0.75vw] font-semibold uppercase tracking-[0.2em] text-white/70">
          Centro Evangelístico en Avivamiento
        </p>
      </div>
    </div>
  );
}

/** Próximo culto calculado en el cliente (se refresca cada minuto). */
function useProximo(horarios: ReturnType<typeof useDatosOverlay>["horarios"]) {
  const [p, setP] = useState<ReturnType<typeof proximoCulto>>(null);
  useEffect(() => {
    const calc = () => setP(proximoCulto(horarios, Date.now()));
    calc();
    const id = window.setInterval(calc, 60_000);
    return () => window.clearInterval(id);
  }, [horarios]);
  return p;
}

/** Entrada lateral de los tercios inferiores. */
const entrada = "aparecer";

// ------------------------------------------------- 1. Comenzamos pronto (full)

/** «hoy» / «mañana» / «el miércoles 4 de noviembre», en hora de Bogotá. */
function cuando(inicio: Date): string {
  const dia = (d: Date) =>
    new Intl.DateTimeFormat("en-CA", { timeZone: "America/Bogota" }).format(d);
  const hoy = dia(new Date());
  const manana = dia(new Date(Date.now() + 86_400_000));
  const objetivo = dia(inicio);
  if (objetivo === hoy) return "hoy";
  if (objetivo === manana) return "mañana";
  return `el ${formatearFecha(inicio.toISOString(), { weekday: "long", day: "numeric", month: "long" })}`;
}

export function EscenaComenzamos() {
  const d = useDatosOverlay();
  const p = useProximo(d.horarios);
  return (
    <div className="relative isolate grid h-full grid-cols-[1fr_auto] items-center gap-[4vw] px-[5vw] py-[4vw]">
      <FondoMarca />

      <div className="flex h-full flex-col justify-between">
        <span className="inline-flex w-fit items-center gap-[0.6vw] rounded-full border border-white/15 bg-white/5 px-[1.2vw] py-[0.5vw] text-[0.9vw] font-bold uppercase tracking-[0.25em] text-fuego-1 backdrop-blur">
          <span className="relative flex size-[0.6vw]">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-1 opacity-70" />
            <span className="relative inline-flex size-[0.6vw] rounded-full bg-fuego-1" />
          </span>
          Transmisión en vivo
        </span>

        <div>
          <h1 className="font-display text-[6vw] font-extrabold leading-[0.9] tracking-[-0.04em]">
            {p ? p.horario.nombre : "Bienvenidos"}
          </h1>
          {p && (
            <p className="mt-[1.4vw] font-display text-[2.4vw] font-bold leading-tight">
              Comenzamos {cuando(p.inicio)} a las{" "}
              <span className="texto-fuego">{p.horario.hora}</span>
            </p>
          )}
          <p className="mt-[1vw] text-[1.4vw] text-white/70">
            {d.mensajeEspera || "Prepara tu corazón. Ya casi empezamos."}
          </p>
          <div className="mt-[2.5vw] w-[44vw]">
            <p className="mb-[0.8vw] text-[0.9vw] font-bold uppercase tracking-[0.25em] text-white/60">
              Faltan
            </p>
            <CuentaRegresiva destino={p?.inicio.toISOString()} />
          </div>
        </div>

        <p className="text-[1.1vw] text-white/70">
          Síguenos en <span className="font-semibold text-fuego-1">{siteConfig.instagramHandle}</span>
          {"  ·  "}WhatsApp <span className="font-semibold text-fuego-1">{d.telefono}</span>
        </p>
      </div>

      {/* Logo grande con brillo de fuego */}
      <div className="relative flex flex-col items-center text-center">
        <div aria-hidden="true" className="orbe orbe-fuego -z-10 size-[30vw] opacity-70" />
        <LogoFicha tamano="17vw" />
        <p className="mt-[2vw] font-display text-[2.6vw] font-extrabold leading-none tracking-tight">
          Iglesia CEA
        </p>
        <p className="mt-[0.6vw] text-[0.9vw] font-semibold uppercase tracking-[0.22em] text-white/70">
          Centro Evangelístico en Avivamiento
        </p>
      </div>
    </div>
  );
}

// ------------------------------------------- 2. Predicador (tercio inferior)

/** true si la escena se abre como vista previa (índice /overlay con ?vista=1). */
function useVistaPrevia() {
  const [vista, setVista] = useState(false);
  useEffect(() => {
    // Sincronización con la URL tras el montaje (no existe en el servidor).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setVista(new URLSearchParams(window.location.search).has("vista"));
  }, []);
  return vista;
}

export function EscenaPredicador() {
  const d = useDatosOverlay();
  const vista = useVistaPrevia();
  // Sin nombre no se muestra nada en OBS (nunca una franja vacía al aire);
  // en la vista previa del índice se muestra un ejemplo.
  if (!d.predicadorNombre && !vista) return null;
  const nombre = d.predicadorNombre || "Nombre de quien predica";
  const cargo = d.predicadorNombre ? d.predicadorCargo : "Cargo o tema del mensaje";
  return (
    <div className="absolute bottom-[6vw] left-[4vw]">
      <div key={nombre + cargo} className={entrada}>
        <div className="flex items-stretch overflow-hidden rounded-[1vw] shadow-2xl">
          <span className="w-[0.6vw] bg-[image:var(--fuego-gradiente)]" />
          <div className="bg-cea-noche/90 px-[2vw] py-[1.2vw] backdrop-blur-md">
            <p className="font-display text-[2.6vw] font-extrabold leading-none tracking-[-0.02em]">
              {nombre}
            </p>
            {cargo && (
              <p className="mt-[0.6vw] text-[1.2vw] font-semibold uppercase tracking-[0.18em] text-fuego-1">
                {cargo}
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------- 3. Versículo (tercio inferior)

export function EscenaVersiculo() {
  const d = useDatosOverlay();
  const estado = useEstadoVersiculo();

  // Sin uso del panel todavía: primera parte del primer versículo preparado.
  let actual: { referencia: string; texto: string; parte: number; total: number } | null = null;
  if (estado === null) {
    const v = d.versiculos[0];
    if (v) {
      const partes = partirPasaje(v.texto);
      actual = { referencia: v.referencia, texto: partes[0], parte: 1, total: partes.length };
    }
  } else if (estado.visible) {
    actual = estado;
  }
  if (!actual) return null;

  return (
    <div className="absolute inset-x-[6vw] bottom-[4vw]">
      <figure
        key={`${actual.referencia}-${actual.parte}-${actual.texto.length}`}
        className={`${entrada} rounded-[1.4vw] border border-white/15 bg-cea-noche/85 px-[3vw] py-[2vw] shadow-2xl backdrop-blur-md`}
      >
        <blockquote
          className="font-display font-semibold leading-snug"
          style={{ fontSize: tamanoVersiculo(actual.texto) }}
        >
          <span className="texto-fuego">“</span>
          {actual.texto}
          <span className="texto-fuego">”</span>
        </blockquote>
        <figcaption className="mt-[1vw] flex items-center gap-[0.8vw] text-[1.1vw] font-bold uppercase tracking-[0.2em] text-fuego-1">
          <span className="h-[2px] w-[2.5vw] bg-fuego-1" />
          {actual.referencia}
          {actual.total > 1 && (
            <span className="ml-auto text-[0.95vw] tracking-[0.15em] text-white/55">
              {actual.parte}/{actual.total}
            </span>
          )}
        </figcaption>
      </figure>
    </div>
  );
}

// ---------------------------------------------- 4. Oración (tercio inferior)

export function EscenaOracion() {
  const d = useDatosOverlay();
  return (
    <div className="absolute bottom-[6vw] left-[4vw]">
      <div className={`${entrada} flex items-center gap-[1.4vw] rounded-[1vw] bg-cea-noche/90 py-[1.2vw] pl-[1.2vw] pr-[2.4vw] shadow-2xl backdrop-blur-md`}>
        <span className="grid size-[4.5vw] place-items-center rounded-[0.9vw] bg-[image:var(--fuego-gradiente)] text-cea-noche">
          <HandHeart className="size-[2.4vw]" />
        </span>
        <div>
          <p className="font-display text-[2.2vw] font-extrabold leading-none">¿Necesitas oración?</p>
          <p className="mt-[0.6vw] flex items-center gap-[0.5vw] text-[1.4vw] text-white/85">
            <MessageCircle className="size-[1.4vw] text-fuego-1" />
            Escríbenos al WhatsApp <span className="font-bold text-fuego-1">{d.telefono}</span>
          </p>
        </div>
      </div>
    </div>
  );
}

// ------------------------------------------------- 5. Logo de esquina (fijo)

export function EscenaLogo() {
  return (
    <div className="absolute right-[2vw] top-[2vw] flex items-center gap-[0.8vw] opacity-90">
      <LogoFicha tamano="3.6vw" />
    </div>
  );
}

// ------------------------------------------- 6. Anuncio del evento (full)

export function EscenaAnuncio() {
  const d = useDatosOverlay();
  const ev = d.evento;
  return (
    <div className="relative isolate flex h-full flex-col justify-between p-[5vw]">
      {ev?.imagen && (
        <Image src={ev.imagen} alt="" fill priority sizes="100vw" className="-z-20 object-cover opacity-60" />
      )}
      <div aria-hidden="true" className="absolute inset-0 -z-10 bg-gradient-to-r from-cea-noche via-cea-noche/80 to-cea-noche/20" />
      <div className="orbe orbe-fuego -z-10 bottom-[-18vw] right-[5%] size-[40vw]" />
      <Marca tamano="3.4vw" />
      {ev ? (
        <div className="max-w-[60vw]">
          <p className="text-[1.1vw] font-bold uppercase tracking-[0.3em] text-fuego-1">Se viene</p>
          <h1 className="mt-[1vw] font-display text-[7vw] font-extrabold uppercase leading-[0.85] tracking-[-0.05em]">
            <span className="texto-fuego">{ev.titulo}</span>
          </h1>
          <p className="mt-[1.5vw] flex flex-wrap gap-x-[2vw] gap-y-[0.5vw] text-[1.4vw] text-white/85">
            <span className="inline-flex items-center gap-[0.5vw]">
              <CalendarDays className="size-[1.4vw] text-fuego-1" />
              <span className="first-letter:uppercase">
                {formatearFecha(ev.inicio, { weekday: "long", day: "numeric", month: "long" })} ·{" "}
                {formatearHora(ev.inicio)}
              </span>
            </span>
            <span className="inline-flex items-center gap-[0.5vw]">
              <MapPin className="size-[1.4vw] text-fuego-1" />
              {ev.lugar}
            </span>
          </p>
          <div className="mt-[2.5vw] w-[46vw]">
            <CuentaRegresiva destino={ev.inicio} />
          </div>
        </div>
      ) : (
        <p className="text-[2vw] text-white/70">No hay un evento destacado.</p>
      )}
      <p className="text-[1.2vw] text-white/75">
        Inscríbete por WhatsApp <span className="font-bold text-fuego-1">{d.telefono}</span>
      </p>
    </div>
  );
}

// ------------------------------------------------------- 7. Cierre (full)

export function EscenaCierre() {
  const d = useDatosOverlay();
  const p = useProximo(d.horarios);
  return (
    <div className="relative isolate flex h-full flex-col items-center justify-center p-[5vw] text-center">
      <FondoMarca />
      <LogoFicha tamano="7vw" />
      <h1 className="mt-[2.5vw] font-display text-[6vw] font-extrabold leading-[0.9] tracking-[-0.04em]">
        Gracias por <span className="texto-fuego">acompañarnos</span>
      </h1>
      {p && (
        <p className="mt-[1.8vw] text-[1.6vw] text-white/80">
          Te esperamos en el próximo{" "}
          <span className="font-semibold text-white">{p.horario.nombre.toLowerCase()}</span> ·{" "}
          <span className="first-letter:uppercase">
            {formatearFecha(p.inicio.toISOString(), { weekday: "long" })}
          </span>{" "}
          {p.horario.hora}
        </p>
      )}
      <div className="mt-[3vw] flex gap-[1.5vw] text-[1.3vw]">
        <span className="rounded-full border border-white/20 bg-white/10 px-[1.6vw] py-[0.6vw]">
          Instagram <b className="text-fuego-1">{siteConfig.instagramHandle}</b>
        </span>
        <span className="rounded-full border border-white/20 bg-white/10 px-[1.6vw] py-[0.6vw]">
          WhatsApp <b className="text-fuego-1">{d.telefono}</b>
        </span>
      </div>
    </div>
  );
}

// ------------------------------------------------------ 9. Letras (canciones)

/** Estrofa de ejemplo para la vista previa del índice. */
const LETRA_EJEMPLO: Extract<EstadoLetra, { visible: true }> = {
  visible: true,
  cancionId: "ejemplo",
  titulo: "Grande Es Tu Fidelidad",
  etiqueta: "Coro",
  texto:
    "Grande es tu fidelidad Señor\nGrande es tu fidelidad\nCada día tus misericordias son nuevas\nGrande es tu fidelidad",
  indice: 1,
  total: 3,
  t: 0,
};

/** Letra a mostrar: la del panel, o el ejemplo en la vista previa. */
function useLetraActual() {
  const estado = useEstadoLetra();
  const vista = useVistaPrevia();
  if (estado?.visible) return estado;
  return vista && !estado ? LETRA_EJEMPLO : null;
}

/**
 * Pantalla completa para las pantallas del templo (Proyector de OBS). Letra
 * grande y centrada sobre el fondo de marca, sin brasas para no distraer.
 * Con la letra oculta queda solo el fondo con el logo tenue.
 */
export function EscenaLetraTemplo() {
  const letra = useLetraActual();
  return (
    <div className="relative isolate flex h-full flex-col items-center justify-center px-[5vw] text-center">
      <FondoMarca conBrasas={false} />
      {letra ? (
        <>
          <div
            key={`${letra.cancionId}-${letra.indice}`}
            className="letra-entra font-display font-bold leading-[1.25] tracking-[-0.01em] [text-shadow:0_0.3vw_1.5vw_rgba(0,0,20,0.6)]"
            style={{ fontSize: tamanoLetra(letra.texto, 5.2, 88, 42) }}
          >
            {lineas(letra.texto).map((l, i) => (
              <p key={i}>{l}</p>
            ))}
          </div>
          <p className="absolute bottom-[2.2vw] text-[1vw] font-semibold uppercase tracking-[0.25em] text-white/45">
            {letra.titulo}
          </p>
        </>
      ) : (
        <div className="opacity-25">
          <LogoFicha tamano="9vw" />
        </div>
      )}
    </div>
  );
}

/** Tercio inferior con la letra, encima de la cámara, para la transmisión. */
export function EscenaLetra() {
  const letra = useLetraActual();
  if (!letra) return null;
  return (
    <div className="absolute inset-x-[8vw] bottom-[3vw] flex justify-center">
      <div
        key={`${letra.cancionId}-${letra.indice}`}
        className="letra-entra rounded-[1.2vw] border border-white/15 bg-cea-noche/80 px-[3vw] py-[1.4vw] text-center shadow-2xl backdrop-blur-md"
      >
        <div
          className="font-display font-semibold leading-[1.25]"
          style={{ fontSize: tamanoLetra(letra.texto, 2.3, 76, 13) }}
        >
          {lineas(letra.texto).map((l, i) => (
            <p key={i}>{l}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

// ----------------------------------------- 8. Volvemos en un momento (full)

export function EscenaRespaldo() {
  return (
    <div className="relative isolate flex h-full flex-col items-center justify-center p-[5vw] text-center">
      <FondoMarca />
      <span className="relative flex size-[3vw]">
        <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-2/60" />
        <span className="relative inline-flex size-[3vw] rounded-full bg-[image:var(--fuego-gradiente)]" />
      </span>
      <h1 className="mt-[2.5vw] font-display text-[6vw] font-extrabold leading-[0.9] tracking-[-0.04em]">
        Volvemos en <span className="texto-fuego">un momento</span>
      </h1>
      <p className="mt-[1.5vw] text-[1.6vw] text-white/75">
        Estamos resolviendo un detalle técnico. No te vayas.
      </p>
      <div className="absolute bottom-[4vw]">
        <Marca tamano="3vw" />
      </div>
    </div>
  );
}
