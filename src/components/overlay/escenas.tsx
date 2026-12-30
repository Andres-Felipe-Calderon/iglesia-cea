"use client";

import { useEffect, useState, type CSSProperties, type ReactNode } from "react";
import Image from "next/image";
import { BookOpen, CalendarDays, HandHeart, MapPin, MessageCircle, Mic, Music } from "lucide-react";
import { useDatosOverlay } from "./use-datos-overlay";
import { partirPasaje, useEstadoVersiculo } from "./canal-versiculo";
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

function FondoMarca({ conBrasas = true, densidad = 60 }: { conBrasas?: boolean; densidad?: number }) {
  return (
    <div aria-hidden="true" className="superficie-noche grano absolute inset-0 -z-10">
      <div className="orbe orbe-fuego bottom-[-20vw] left-[10%] size-[45vw]" />
      <div className="orbe orbe-azul left-[-12vw] top-[-12vw] size-[40vw]" style={{ animationDelay: "-4s" }} />
      <div className="orbe orbe-oro right-[-8vw] top-[20%] size-[28vw]" style={{ animationDelay: "-2s" }} />
      {conBrasas && <Brasas densidad={densidad} />}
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

/*
 * Hueco de la cámara en la escena «Predicación», en px del lienzo
 * 1920×1080. Debe coincidir con CAMARA_PREDICACION de
 * obs/generar_coleccion.py: en OBS la cámara va DEBAJO de esta capa, que le
 * recorta el hueco redondeado (la cámara llena el hueco y se recorta arriba y
 * abajo porque es más ancho que 16:9).
 */
const HUECO_PREDICACION = { x: 30, y: 32, ancho: 1860, alto: 808, radio: 28 };

/** Puntitos decorativos que se desvanecen hacia un lado. */
function Puntitos({ className, desvanecer }: { className: string; desvanecer: string }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none absolute ${className}`}
      style={{
        backgroundImage: "radial-gradient(circle, rgba(255,255,255,0.55) 0.09vw, transparent 0.13vw)",
        backgroundSize: "0.75vw 0.75vw",
        WebkitMaskImage: desvanecer,
        maskImage: desvanecer,
      }}
    />
  );
}

/**
 * Marco de cámara de las escenas «Predicación» y «Lectura (versículo)»:
 * fondo azul con franjas diagonales, hueco redondeado para la cámara con
 * marco dorado (cortado arriba a la derecha por el logo). Lo de abajo (placa
 * o versículo) llega como `children`. Mismo lenguaje que «Diapositivas».
 */
function MarcoCamara({ children }: { children?: ReactNode }) {
  const vista = useVistaPrevia();
  const h = HUECO_PREDICACION;
  // Marco: rectángulo redondeado 4 px por fuera del hueco, abierto arriba a
  // la derecha donde va el logo.
  const marco =
    "M 1832 178 H 1866 Q 1894 178 1894 206 V 816 Q 1894 844 1866 844 H 54 Q 26 844 26 816 V 56 Q 26 28 54 28 H 1736 Q 1764 28 1764 56 V 104";

  return (
    <div className="absolute inset-0">
      {vista && (
        <div
          className="absolute grid place-items-center bg-[#0a0a2b] font-display text-[1.6vw] font-bold text-white/25"
          style={{ left: vw(h.x), top: vw(h.y), width: vw(h.ancho), height: vw(h.alto) }}
        >
          Cámara
        </div>
      )}

      {/* Fondo con el hueco de la cámara. */}
      <div className="absolute inset-0" style={mascaraConHuecos([h])}>
        <div className="superficie-noche absolute inset-0" />
        <div className="orbe orbe-azul left-[-12vw] top-[-12vw] size-[40vw]" />
        <div className="orbe orbe-fuego bottom-[-24vw] right-[20%] size-[38vw] opacity-50" />
        <svg aria-hidden="true" className="absolute inset-0 h-full w-full" viewBox="0 0 1920 1080" preserveAspectRatio="none">
          <defs>
            <linearGradient id="pred-oro" x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#fde68a" />
              <stop offset="0.5" stopColor="#eca81a" />
              <stop offset="1" stopColor="#e0861c" />
            </linearGradient>
          </defs>
          {/* Franjas diagonales azules. */}
          <polygon points="0,120 60,0 160,0 0,330" fill="#3d3d92" opacity="0.35" />
          <polygon points="0,420 0,640 70,500" fill="#3d3d92" opacity="0.25" />
          <polygon points="1080,0 1210,0 1150,28 1060,28" fill="#6262d6" opacity="0.4" />
          <polygon points="1920,860 1920,1080 1640,1080" fill="#3d3d92" opacity="0.3" />
          {/* Barrido dorado abajo a la derecha y acento abajo a la izquierda. */}
          <path d="M 1500 1080 C 1680 1060 1830 1010 1920 930 L 1920 1080 Z" fill="url(#pred-oro)" />
          <path d="M 1560 1080 C 1720 1052 1850 1000 1920 945" stroke="#fef3c7" strokeWidth="2" fill="none" opacity="0.6" />
          <polygon points="0,905 58,905 30,1010 0,1010" fill="url(#pred-oro)" />
        </svg>
        <div className="absolute inset-0 opacity-50">
          <Brasas densidad={22} />
        </div>
      </div>

      {/* Puntitos en las esquinas, sobre la imagen. */}
      <Puntitos
        className="left-[2vw] top-[2vw] h-[8vw] w-[9vw]"
        desvanecer="radial-gradient(circle at 0 0, #000 30%, transparent 75%)"
      />
      <Puntitos
        className="bottom-[13vw] right-[2vw] h-[8vw] w-[9vw]"
        desvanecer="radial-gradient(circle at 100% 100%, #000 30%, transparent 75%)"
      />

      {/* Marco dorado con brillo y destellos. */}
      <svg aria-hidden="true" className="pointer-events-none absolute inset-0 h-full w-full" viewBox="0 0 1920 1080" preserveAspectRatio="none">
        <defs>
          <linearGradient id="pred-marco" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="1920" y2="1080">
            <stop offset="0" stopColor="#fde68a" />
            <stop offset="0.45" stopColor="#eca81a" />
            <stop offset="0.7" stopColor="#fcd84c" />
            <stop offset="1" stopColor="#fde68a" />
          </linearGradient>
          <filter id="pred-brillo" x="-5%" y="-5%" width="110%" height="110%">
            <feGaussianBlur stdDeviation="7" />
          </filter>
        </defs>
        <path d={marco} stroke="url(#pred-marco)" strokeWidth="12" fill="none" filter="url(#pred-brillo)" opacity="0.55" />
        <path d={marco} stroke="url(#pred-marco)" strokeWidth="4.5" fill="none" strokeLinecap="round" />
      </svg>
      <Destello x={300} y={28} ancho={260} />
      <Destello x={340} y={844} ancho={260} />
      <Destello x={1640} y={844} ancho={260} />

      {/* Logo en el corte del marco. */}
      <div className="absolute drop-shadow-[0_0.4vw_1vw_rgba(0,0,20,0.5)]" style={{ left: vw(1786), top: vw(34) }}>
        <LogoFicha tamano={vw(104)} />
      </div>

      {children}
    </div>
  );
}

/** Dos franjas doradas inclinadas que rematan una placa. */
function FranjasDoradas() {
  return (
    <>
      <span className="ml-[0.9vw] h-[4.6vw] w-[0.55vw] shrink-0 -skew-x-[22deg] bg-[linear-gradient(#fde68a,#eca81a)]" />
      <span className="ml-[0.45vw] h-[3.6vw] w-[0.35vw] shrink-0 -skew-x-[22deg] bg-[linear-gradient(#fde68a,#e0861c)] opacity-80" />
    </>
  );
}

/** Escena «Predicación»: marco de cámara + placa del predicador + lema y redes. */
export function EscenaPredicador() {
  const d = useDatosOverlay();
  const vista = useVistaPrevia();
  // Sin nombre no hay placa (nunca una placa vacía al aire); el marco sí.
  const nombre = d.predicadorNombre || (vista ? "Nombre de quien predica" : "");
  const cargo = d.predicadorCargo || "Predicador";

  return (
    <MarcoCamara>
      {/* Placa del predicador con franjas doradas. */}
      {nombre && (
        <div key={nombre + cargo} className={`${entrada} absolute flex items-center`} style={{ left: vw(48), top: vw(880) }}>
          <div className="relative -skew-x-[14deg] rounded-[0.6vw] bg-[linear-gradient(100deg,#2c2c75,#12123f_75%)] p-[0.16vw] shadow-[0_0_1.4vw_rgba(236,168,26,0.35),0_0.8vw_2vw_rgba(0,0,20,0.6)]">
            <span className="absolute inset-0 -z-0 rounded-[0.6vw] bg-[linear-gradient(90deg,#fde68a,#eca81a_40%,#fcd84c_70%,#e0861c)]" />
            <div className="relative flex items-center gap-[1.3vw] rounded-[0.5vw] bg-[linear-gradient(100deg,#2c2c75,#12123f_75%)] py-[0.9vw] pl-[1.6vw] pr-[3vw]">
              <span className="grid size-[5vw] shrink-0 skew-x-[14deg] place-items-center rounded-full bg-[#0a0a2b] shadow-[inset_0_0_0_0.22vw_#eca81a,0_0_1vw_rgba(236,168,26,0.45)]">
                <Mic className="size-[2.6vw] text-[#fcd84c]" strokeWidth={2.2} />
              </span>
              <div className="skew-x-[14deg] leading-none">
                <p className="font-display text-[2.35vw] font-extrabold tracking-[-0.01em]">{nombre}</p>
                <p className="mt-[0.45vw] text-[1.3vw] font-bold italic text-[#fcd84c]">{cargo}</p>
              </div>
            </div>
          </div>
          <FranjasDoradas />
        </div>
      )}

      {/* Derecha: lema, separador y redes. */}
      <div className="absolute flex items-center gap-[1.4vw]" style={{ right: vw(170), top: vw(950) }}>
        <p className="flex items-baseline gap-[0.6vw] font-display text-[1.45vw] font-bold">
          Conectando con
          <span className="texto-fuego font-[family-name:var(--font-script)] text-[2.9vw] font-normal leading-none">
            Dios
          </span>
        </p>
        <span className="h-[3vw] w-[0.12vw] bg-[#eca81a]" />
        <div className="flex items-center gap-[0.8vw] text-white">
          <IconoYoutube className="size-[1.9vw]" />
          <IconoInstagram className="size-[1.6vw]" />
          <IconoFacebook className="size-[1.7vw]" />
          <span className="font-display text-[1.15vw] font-bold">{siteConfig.instagramHandle}</span>
        </div>
      </div>
    </MarcoCamara>
  );
}

// --------------------------------------------- 3. Versículo (tercio inferior)

type VersiculoEnPantalla = { referencia: string; texto: string; parte: number; total: number };

/**
 * Versículo a mostrar: el que mandó el panel «Versículos»; si nunca se usó,
 * la primera parte del primer versículo preparado. null = oculto.
 */
function useVersiculoActual(): VersiculoEnPantalla | null {
  const d = useDatosOverlay();
  const estado = useEstadoVersiculo();
  if (estado === null) {
    const v = d.versiculos[0];
    if (!v) return null;
    const partes = partirPasaje(v.texto);
    return { referencia: v.referencia, texto: partes[0], parte: 1, total: partes.length };
  }
  return estado.visible ? estado : null;
}

/**
 * Escena «Lectura (versículo)» de la transmisión: el mismo marco de cámara
 * de la predicación y, abajo, la tarjeta del versículo con borde dorado.
 */
export function EscenaVersiculo() {
  const actual = useVersiculoActual();
  const n = actual?.texto.length ?? 0;
  const tamano = n <= 110 ? "1.75vw" : n <= 180 ? "1.5vw" : "1.3vw";

  return (
    <MarcoCamara>
      {actual && (
        <div
          key={`${actual.referencia}-${actual.parte}-${actual.texto.length}`}
          className="letra-entra absolute flex items-center"
          style={{ left: vw(48), top: vw(866), width: vw(1640) }}
        >
          <div className="relative min-w-0 flex-1 rounded-[0.8vw] p-[0.16vw] shadow-[0_0_1.4vw_rgba(236,168,26,0.35),0_0.8vw_2vw_rgba(0,0,20,0.6)]">
            <span className="absolute inset-0 rounded-[0.8vw] bg-[linear-gradient(90deg,#fde68a,#eca81a_40%,#fcd84c_70%,#e0861c)]" />
            <div className="relative flex items-center gap-[1.4vw] rounded-[0.7vw] bg-[linear-gradient(100deg,#2c2c75,#12123f_75%)] py-[0.9vw] pl-[1.4vw] pr-[2vw]">
              <span className="grid size-[5vw] shrink-0 place-items-center rounded-full bg-[#0a0a2b] shadow-[inset_0_0_0_0.22vw_#eca81a,0_0_1vw_rgba(236,168,26,0.45)]">
                <BookOpen className="size-[2.5vw] text-[#fcd84c]" strokeWidth={1.8} />
              </span>
              <div className="min-w-0 flex-1">
                <p className="line-clamp-3 italic leading-[1.3] text-white" style={{ fontSize: tamano }}>
                  “{actual.texto}”
                </p>
                <p className="mt-[0.4vw] flex items-center gap-[0.7vw] font-display text-[1.25vw] font-extrabold text-[#fcd84c]">
                  {actual.referencia}
                  {actual.total > 1 && (
                    <span className="rounded-full bg-white/10 px-[0.6vw] py-[0.1vw] text-[0.85vw] font-bold text-white/70">
                      {actual.parte}/{actual.total}
                    </span>
                  )}
                </p>
              </div>
            </div>
          </div>
          <FranjasDoradas />
        </div>
      )}
    </MarcoCamara>
  );
}

/**
 * Versículo a pantalla completa para las pantallas del templo (Proyector de
 * OBS): texto grande sobre el fondo de marca. Con el versículo oculto queda
 * el fondo con el logo tenue.
 */
export function EscenaVersiculoTemplo() {
  const actual = useVersiculoActual();
  const n = actual?.texto.length ?? 0;
  const tamano = n <= 90 ? "4.2vw" : n <= 160 ? "3.4vw" : "2.8vw";
  return (
    <div className="relative isolate flex h-full flex-col items-center justify-center px-[8vw] text-center">
      <FondoMarca conBrasas={false} />
      {actual ? (
        <figure key={`${actual.referencia}-${actual.parte}-${actual.texto.length}`} className="letra-entra max-w-[84vw]">
          <blockquote
            className="font-display font-bold leading-[1.18] tracking-[-0.01em] text-balance [text-shadow:0_0.3vw_1.5vw_rgba(0,0,20,0.6)]"
            style={{ fontSize: tamano }}
          >
            <span className="texto-fuego">“</span>
            {actual.texto}
            <span className="texto-fuego">”</span>
          </blockquote>
          <figcaption className="mt-[2vw] flex items-center justify-center gap-[1vw] font-display text-[2vw] font-extrabold text-[#fcd84c]">
            <span className="h-[0.15vw] w-[4vw] bg-[linear-gradient(90deg,transparent,#fcd84c)]" />
            {actual.referencia}
            {actual.total > 1 && <span className="text-[1.2vw] font-bold text-white/50">{actual.parte}/{actual.total}</span>}
            <span className="h-[0.15vw] w-[4vw] bg-[linear-gradient(90deg,#fcd84c,transparent)]" />
          </figcaption>
        </figure>
      ) : (
        <div className="opacity-25">
          <LogoFicha tamano="9vw" />
        </div>
      )}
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
 * Estrofa en la tarjeta de la transmisión: hasta 2 líneas en una columna;
 * con más, la primera mitad a la izquierda y el resto a la derecha (con un
 * separador dorado), para que 4 líneas no hagan la tarjeta demasiado alta.
 */
function LetraEnColumnas({ texto }: { texto: string }) {
  const ls = lineas(texto);
  const clase = "font-display font-semibold leading-[1.25] text-white";
  if (ls.length <= 2) {
    return (
      <div className={clase} style={{ fontSize: tamanoLetra(texto, 1.9, 72, 5) }}>
        {ls.map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
    );
  }
  const mitad = Math.ceil(ls.length / 2);
  const columnas = [ls.slice(0, mitad), ls.slice(mitad)];
  // Mismo tamaño en las dos columnas: el que exija la más exigente.
  const tamano = columnas
    .map((c) => tamanoLetra(c.join("\n"), 1.75, 34, 5))
    .reduce((a, b) => (parseFloat(a) < parseFloat(b) ? a : b));
  return (
    <div className={`${clase} grid grid-cols-[1fr_auto_1fr] items-center gap-x-[1.6vw]`} style={{ fontSize: tamano }}>
      <div>
        {columnas[0].map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
      <span className="h-[80%] w-[0.12vw] bg-[linear-gradient(transparent,#eca81a,transparent)]" />
      <div>
        {columnas[1].map((l, i) => (
          <p key={i}>{l}</p>
        ))}
      </div>
    </div>
  );
}

/**
 * Escena «Alabanza» con marco: la cámara en el mismo marco dorado de la
 * predicación y, abajo, la estrofa que se elija en el panel «Canciones»
 * (la misma que sale en las pantallas del templo). Con la letra oculta (Esc)
 * la tarjeta desaparece y queda solo la cámara.
 */
export function EscenaAlabanza() {
  const letra = useLetraActual();
  return (
    <MarcoCamara>
      {letra && (
        <div
          key={`${letra.cancionId}-${letra.indice}`}
          className="letra-entra absolute flex items-center"
          style={{ left: vw(48), top: vw(862), width: vw(1640) }}
        >
          <div className="relative min-w-0 flex-1 rounded-[0.8vw] p-[0.16vw] shadow-[0_0_1.4vw_rgba(236,168,26,0.35),0_0.8vw_2vw_rgba(0,0,20,0.6)]">
            <span className="absolute inset-0 rounded-[0.8vw] bg-[linear-gradient(90deg,#fde68a,#eca81a_40%,#fcd84c_70%,#e0861c)]" />
            <div className="relative flex items-center gap-[1.4vw] rounded-[0.7vw] bg-[linear-gradient(100deg,#2c2c75,#12123f_75%)] py-[0.8vw] pl-[1.4vw] pr-[2vw]">
              <span className="grid size-[5vw] shrink-0 place-items-center rounded-full bg-[#0a0a2b] shadow-[inset_0_0_0_0.22vw_#eca81a,0_0_1vw_rgba(236,168,26,0.45)]">
                <Music className="size-[2.4vw] text-[#fcd84c]" strokeWidth={2} />
              </span>
              <div className="min-w-0 flex-1">
                <LetraEnColumnas texto={letra.texto} />
                <p className="mt-[0.35vw] truncate text-[0.95vw] font-bold uppercase tracking-[0.18em] text-[#fcd84c]">
                  {letra.titulo}
                  {letra.etiqueta && <span className="ml-[0.8vw] text-white/55">{letra.etiqueta}</span>}
                </p>
              </div>
            </div>
          </div>
          <FranjasDoradas />
        </div>
      )}
    </MarcoCamara>
  );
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

// ------------------------------------------- 11. Diapositivas (transmisión)

/*
 * Huecos de la escena «Diapositivas», en px del lienzo 1920×1080. Deben
 * coincidir con DIAPOSITIVAS y CAMARA_PIP de obs/generar_coleccion.py: en
 * OBS la captura de PowerPoint y la cámara van DEBAJO de esta capa, que les
 * recorta un hueco redondeado y dibuja los marcos dorados alrededor.
 */
const HUECO_DIAPO = { x: 510, y: 135, ancho: 1360, alto: 765, radio: 22 };
const HUECO_CAMARA = { x: 28, y: 200, ancho: 440, alto: 248, radio: 18 };
const vw = (px: number) => `${(px / 19.2).toFixed(4)}vw`;

type Hueco = typeof HUECO_DIAPO;

/** Fondo azul con los dos huecos recortados (máscara SVG con esquinas redondeadas). */
function mascaraConHuecos(huecos: Hueco[]): CSSProperties {
  const rects = huecos
    .map((h) => `<rect x='${h.x}' y='${h.y}' width='${h.ancho}' height='${h.alto}' rx='${h.radio}'/>`)
    .join("");
  const svg = `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 1920 1080' preserveAspectRatio='none'>${rects}</svg>`;
  const capas = `linear-gradient(#000,#000), url("data:image/svg+xml;utf8,${encodeURIComponent(svg)}")`;
  return {
    WebkitMaskImage: capas,
    WebkitMaskSize: "100% 100%",
    WebkitMaskRepeat: "no-repeat",
    WebkitMaskComposite: "xor",
    maskImage: capas,
    maskSize: "100% 100%",
    maskRepeat: "no-repeat",
    maskComposite: "exclude",
  };
}

/** Destello de luz dorada (centro de los bordes de los marcos y de la línea inferior). */
function Destello({ x, y, ancho = 140 }: { x: number; y: number; ancho?: number }) {
  return (
    <span
      aria-hidden="true"
      className="pointer-events-none absolute -translate-x-1/2 -translate-y-1/2 mix-blend-screen"
      style={{ left: vw(x), top: vw(y), width: vw(ancho), height: vw(ancho / 5) }}
    >
      <span className="absolute inset-0 rounded-full bg-[radial-gradient(closest-side,rgba(253,230,138,0.9),rgba(236,168,26,0.35)_45%,transparent)]" />
      <span className="absolute inset-y-[42%] left-[30%] right-[30%] rounded-full bg-white/90 blur-[0.15vw]" />
    </span>
  );
}

/** Marco dorado alrededor de un hueco, con brillo y destellos arriba y abajo. */
function MarcoDorado({ h, grosor = 4 }: { h: Hueco; grosor?: number }) {
  const caja = {
    left: vw(h.x - grosor),
    top: vw(h.y - grosor),
    width: vw(h.ancho + grosor * 2),
    height: vw(h.alto + grosor * 2),
    borderRadius: vw(h.radio + grosor),
  };
  return (
    <>
      <div className="absolute shadow-[0_0_1.6vw_0.1vw_rgba(236,168,26,0.45)]" style={caja} />
      <div className="borde-fuego absolute" style={{ ...caja, "--grosor": vw(grosor) } as CSSProperties} />
      <Destello x={h.x + h.ancho / 2} y={h.y - grosor / 2} ancho={Math.min(260, h.ancho * 0.4)} />
      <Destello x={h.x + h.ancho / 2} y={h.y + h.alto + grosor / 2} ancho={Math.min(260, h.ancho * 0.4)} />
    </>
  );
}

/** Curvas doradas del fondo (como cintas de luz). */
function CurvasDoradas() {
  return (
    <svg
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 h-full w-full"
      viewBox="0 0 1920 1080"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="oro" x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#e0861c" stopOpacity="0" />
          <stop offset="0.25" stopColor="#eca81a" />
          <stop offset="0.6" stopColor="#fde68a" />
          <stop offset="1" stopColor="#eca81a" stopOpacity="0" />
        </linearGradient>
        {/* En px del lienzo: con la caja de una línea recta (alto 0) el
            degradado relativo no se dibuja. */}
        <linearGradient id="oro-linea" gradientUnits="userSpaceOnUse" x1="0" x2="1920" y1="0" y2="0">
          <stop offset="0" stopColor="#eca81a" stopOpacity="0.2" />
          <stop offset="0.2" stopColor="#fcd84c" />
          <stop offset="0.8" stopColor="#fcd84c" />
          <stop offset="1" stopColor="#eca81a" stopOpacity="0.3" />
        </linearGradient>
        <linearGradient id="barrido" x1="0" x2="0" y1="0" y2="1">
          <stop offset="0" stopColor="#3d3d92" stopOpacity="0.55" />
          <stop offset="1" stopColor="#12123f" stopOpacity="0.9" />
        </linearGradient>
        <filter id="brillo" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
      </defs>

      {/* Cinta superior: sale bajo el encabezado y sube hacia el borde. */}
      <path d="M 300 168 C 520 120 760 55 1060 -12" stroke="url(#oro)" strokeWidth="12" fill="none" filter="url(#brillo)" opacity="0.6" />
      <path d="M 300 168 C 520 120 760 55 1060 -12" stroke="url(#oro)" strokeWidth="3.5" fill="none" />
      <path d="M 360 178 C 600 125 840 60 1180 -12" stroke="url(#oro)" strokeWidth="1.5" fill="none" opacity="0.55" />

      {/* Barrido azul y cinta dorada abajo a la izquierda. */}
      <path d="M -10 690 C 160 760 330 860 560 930 L -10 930 Z" fill="url(#barrido)" />
      <path d="M -10 690 C 160 760 330 860 560 930" stroke="url(#oro)" strokeWidth="14" fill="none" filter="url(#brillo)" opacity="0.7" />
      <path d="M -10 690 C 160 760 330 860 560 930" stroke="url(#oro)" strokeWidth="5" fill="none" />
      <path d="M -10 745 C 140 805 300 885 470 930" stroke="url(#oro)" strokeWidth="1.5" fill="none" opacity="0.6" />

      {/* Línea dorada que separa la barra inferior. */}
      <path d="M 0 930 L 1920 930" stroke="url(#oro-linea)" strokeWidth="6" filter="url(#brillo)" opacity="0.7" />
      <path d="M 0 930 L 1920 930" stroke="url(#oro-linea)" strokeWidth="2" />
    </svg>
  );
}

function IconoYoutube({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <path
        fill="currentColor"
        d="M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8ZM9.8 15.1V8.9l5.4 3.1-5.4 3.1Z"
      />
    </svg>
  );
}

function IconoInstagram({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2.2">
      <rect x="2.5" y="2.5" width="19" height="19" rx="5.5" />
      <circle cx="12" cy="12" r="4.3" />
      <circle cx="17.6" cy="6.4" r="1.2" fill="currentColor" stroke="none" />
    </svg>
  );
}

function IconoFacebook({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} aria-hidden="true">
      <circle cx="12" cy="12" r="11" fill="currentColor" />
      <path fill="#12123f" d="M13.4 21v-7h2.3l.4-2.8h-2.7V9.5c0-.8.3-1.4 1.4-1.4h1.4V5.6a18 18 0 0 0-2.1-.1c-2.1 0-3.5 1.3-3.5 3.6v2.1H8.3V14h2.3v7h2.8Z" />
    </svg>
  );
}

/**
 * Capa de la escena «Diapositivas» para la transmisión: fondo azul con
 * curvas doradas, huecos redondeados para PowerPoint y la cámara (que van
 * debajo en OBS), encabezado con logo y «EN VIVO», placa del predicador,
 * versículo y redes en la barra inferior.
 */
export function EscenaDiapositivas() {
  const d = useDatosOverlay();
  const vista = useVistaPrevia();
  const nombre = d.predicadorNombre || (vista ? "Nombre de quien predica" : "");
  const cargo = d.predicadorCargo || "Predicador";

  return (
    <div className="absolute inset-0">
      {/* Vista previa del índice: qué va en cada hueco. */}
      {vista && (
        <>
          {[
            [HUECO_DIAPO, "Diapositivas"],
            [HUECO_CAMARA, "Cámara"],
          ].map(([h, texto]) => {
            const hh = h as Hueco;
            return (
              <div
                key={texto as string}
                className="absolute grid place-items-center bg-[#0a0a2b] font-display text-[1.6vw] font-bold text-white/25"
                style={{ left: vw(hh.x), top: vw(hh.y), width: vw(hh.ancho), height: vw(hh.alto) }}
              >
                {texto as string}
              </div>
            );
          })}
        </>
      )}

      {/* Fondo con los huecos. */}
      <div className="absolute inset-0" style={mascaraConHuecos([HUECO_DIAPO, HUECO_CAMARA])}>
        <div className="superficie-noche absolute inset-0" />
        <div className="orbe orbe-azul left-[-12vw] top-[-12vw] size-[40vw]" />
        <div className="orbe orbe-fuego bottom-[-22vw] left-[30%] size-[40vw] opacity-60" />
        <div className="absolute inset-0 bg-[radial-gradient(60%_50%_at_85%_100%,rgba(61,61,146,0.35),transparent)]" />
        {/* Marca de agua del logo en la columna. */}
        <Image
          src="/logo-cea-transparente.png"
          alt=""
          width={600}
          height={600}
          className="absolute object-contain opacity-[0.05] [filter:brightness(0)_invert(1)]"
          style={{ left: vw(70), top: vw(560), width: vw(340), height: vw(340) }}
        />
        <CurvasDoradas />
        <div className="absolute inset-0 opacity-60">
          <Brasas densidad={28} />
        </div>
      </div>

      <MarcoDorado h={HUECO_DIAPO} />
      <MarcoDorado h={HUECO_CAMARA} />

      {/* Encabezado: logo + nombre. */}
      <header className="absolute flex items-center" style={{ left: vw(48), top: vw(26) }}>
        <LogoFicha tamano={vw(108)} />
        <span className="mx-[1.1vw] h-[4.4vw] w-[0.16vw] rounded-full bg-[linear-gradient(#fde68a,#eca81a)]" />
        <div className="leading-none">
          <p className="font-display text-[2.35vw] font-extrabold tracking-tight">Iglesia CEA</p>
          <p className="mt-[0.5vw] text-[0.8vw] font-semibold uppercase leading-[1.35] tracking-[0.2em] text-white/85">
            Centro Evangelístico
            <br />
            en Avivamiento
          </p>
        </div>
      </header>

      {/* Arriba a la derecha: lema. */}
      <p
        className="absolute flex items-baseline gap-[0.6vw] font-display text-[1.75vw] font-bold"
        style={{ right: vw(52), top: vw(36) }}
      >
        Conectando con
        <span className="texto-fuego font-[family-name:var(--font-script)] text-[3.3vw] font-normal leading-none">
          Dios
        </span>
      </p>

      {/* Placa inclinada del predicador, debajo de la cámara. */}
      {nombre && (
        <div
          key={nombre + cargo}
          className="aparecer absolute"
          style={{ left: vw(14), top: vw(HUECO_CAMARA.y + HUECO_CAMARA.alto + 26), width: vw(470) }}
        >
          <div className="relative -skew-x-[14deg] overflow-hidden rounded-[0.4vw] border-b-[0.18vw] border-[#eca81a] bg-[linear-gradient(100deg,#2c2c75,#12123f_70%)] shadow-[0_0.6vw_1.4vw_rgba(0,0,20,0.5)]">
            <span className="absolute inset-y-0 left-0 w-[0.6vw] bg-[linear-gradient(#fde68a,#eca81a)]" />
            <div className="flex skew-x-[14deg] items-center gap-[1vw] py-[0.7vw] pl-[2vw] pr-[1.4vw]">
              <Mic className="size-[2.2vw] shrink-0 text-[#fcd84c]" strokeWidth={2.2} />
              <div className="min-w-0 leading-none">
                <p className="truncate font-display text-[1.5vw] font-extrabold">{nombre}</p>
                <p className="mt-[0.35vw] truncate text-[1.05vw] font-bold italic text-[#fcd84c]">{cargo}</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Barra inferior: versículo y redes. */}
      <footer className="absolute inset-x-0 bottom-0 flex items-center" style={{ top: vw(934), paddingLeft: vw(48) }}>
        <BookOpen className="size-[3.6vw] shrink-0 text-[#fcd84c]" strokeWidth={1.6} />
        <span className="mx-[1.4vw] h-[4vw] w-[0.12vw] shrink-0 bg-[#eca81a]" />
        {d.versiculo && (
          <p className="line-clamp-2 max-w-[52vw] text-[1.3vw] italic leading-snug text-white/95">
            “{d.versiculo.texto}”{" "}
            <span className="font-bold not-italic text-[#fcd84c]">{d.versiculo.referencia}</span>
          </p>
        )}
        <span className="mx-[1.6vw] ml-auto h-[4vw] w-[0.12vw] shrink-0 bg-[#eca81a]" />
        <div className="flex items-center gap-[0.9vw] pr-[13vw] text-white">
          <IconoYoutube className="size-[2.2vw]" />
          <IconoInstagram className="size-[1.9vw]" />
          <IconoFacebook className="size-[2vw]" />
          <span className="ml-[0.3vw] font-display text-[1.25vw] font-bold">{siteConfig.instagramHandle}</span>
        </div>
      </footer>

      {/* Esquina dorada «¡Síguenos!». */}
      <div
        className="absolute bottom-0 right-0 flex items-center justify-end bg-[linear-gradient(135deg,#fde68a,#eca81a_55%,#e0861c)] pr-[1.3vw] pt-[0.6vw]"
        style={{ width: vw(290), height: vw(146), clipPath: "polygon(34% 0, 100% 0, 100% 100%, 0 100%)" }}
      >
        <span className="-rotate-6 font-[family-name:var(--font-script)] text-[2.15vw] leading-none text-[#12123f]">
          ¡Síguenos!
        </span>
      </div>
    </div>
  );
}

// ------------------------------------------------------- 10. Espera (full)

const SEGUNDOS_POR_FRASE = 12;

/** [posición izquierda, ancho, alto, retraso, núcleo claro] de cada llama. */
const LLAMAS: [string, string, string, string, boolean][] = [
  ["-6%", "26vw", "30vw", "0s", false],
  ["10%", "18vw", "34vw", "-1.1s", true],
  ["24%", "24vw", "26vw", "-0.4s", false],
  ["38%", "20vw", "38vw", "-1.9s", true],
  ["52%", "26vw", "30vw", "-0.8s", false],
  ["66%", "18vw", "36vw", "-2.3s", true],
  ["78%", "24vw", "28vw", "-1.5s", false],
  ["90%", "20vw", "32vw", "-0.2s", true],
];

/** Fuego que sube desde la base: resplandor + llamas difusas que respiran. */
function Llamas() {
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute inset-x-0 bottom-0 h-[38%] bg-gradient-to-t from-[rgba(224,134,28,0.45)] via-[rgba(236,168,26,0.12)] to-transparent" />
      {LLAMAS.map(([left, ancho, alto, retraso, nucleo], i) => (
        <span
          key={i}
          className="llama"
          style={{
            left,
            width: ancho,
            height: alto,
            animationDelay: retraso,
            animationDuration: `${2.4 + (i % 3) * 0.5}s`,
            background: nucleo
              ? "radial-gradient(50% 60% at 50% 70%, rgba(252,216,76,0.85), rgba(236,168,26,0.55) 45%, rgba(224,134,28,0) 75%)"
              : "radial-gradient(50% 60% at 50% 70%, rgba(236,168,26,0.6), rgba(224,80,30,0.4) 50%, rgba(224,80,30,0) 78%)",
          }}
        />
      ))}
    </div>
  );
}

/**
 * Pantalla de espera: una frase grande que se turna cada 12 s. El turno sale
 * del reloj (no de un contador), así el templo y la transmisión muestran la
 * misma frase aunque se hayan abierto en momentos distintos.
 */
export function EscenaEspera() {
  const d = useDatosOverlay();
  const [turno, setTurno] = useState(0);
  useEffect(() => {
    const calc = () => setTurno(Math.floor(Date.now() / (SEGUNDOS_POR_FRASE * 1000)));
    calc();
    const id = window.setInterval(calc, 1000);
    return () => window.clearInterval(id);
  }, []);

  const frases = d.frasesEspera;
  const frase = frases.length ? frases[turno % frases.length] : null;
  const n = frase?.texto.length ?? 0;
  // Frase corta: gigante y en mayúsculas, como el nombre del campamento.
  // Versículo: tamaño de lectura, en minúsculas.
  const esVersiculo = Boolean(frase?.referencia);
  const tamano = esVersiculo
    ? n <= 70 ? "4.2vw" : "3.3vw"
    : n <= 18 ? "9vw" : n <= 34 ? "7vw" : n <= 60 ? "5.2vw" : "4vw";

  return (
    <div className="relative isolate flex h-full flex-col items-center justify-center px-[7vw] text-center">
      <FondoMarca densidad={130} />
      <Llamas />

      <div className="absolute top-[3.5vw] flex flex-col items-center gap-[1.4vw]">
        <LogoFicha tamano="5.5vw" />
        <span className="inline-flex items-center gap-[0.6vw] rounded-full border border-white/15 bg-white/5 px-[1.2vw] py-[0.45vw] text-[0.85vw] font-bold uppercase tracking-[0.3em] text-fuego-1 backdrop-blur">
          <span className="relative flex size-[0.55vw]">
            <span className="absolute inline-flex size-full animate-ping rounded-full bg-fuego-1 opacity-75" />
            <span className="relative inline-flex size-[0.55vw] rounded-full bg-fuego-1" />
          </span>
          Fuego de avivamiento
        </span>
      </div>

      {frase && (
        <figure key={`${turno}-${frase.texto}`} className="aparecer max-w-[84vw]">
          <blockquote
            className={
              esVersiculo
                ? "font-display font-bold leading-[1.12] tracking-[-0.02em] text-balance [text-shadow:0_0.3vw_2vw_rgba(10,8,40,0.7)]"
                : "font-display font-extrabold uppercase leading-[0.86] tracking-[-0.045em] text-balance drop-shadow-[0_0_2.2vw_rgba(236,168,26,0.45)]"
            }
            style={{ fontSize: tamano }}
          >
            {esVersiculo ? (
              <>
                <span className="texto-fuego">“</span>
                {frase.texto}
                <span className="texto-fuego">”</span>
              </>
            ) : (
              <span className="texto-fuego">{frase.texto}</span>
            )}
          </blockquote>
          {frase.referencia && (
            <figcaption className="mt-[1.8vw] flex items-center justify-center gap-[0.8vw] text-[1.3vw] font-bold uppercase tracking-[0.22em] text-fuego-1">
              <span className="h-[2px] w-[2.5vw] bg-fuego-1" />
              {frase.referencia}
              <span className="h-[2px] w-[2.5vw] bg-fuego-1" />
            </figcaption>
          )}
        </figure>
      )}
      <p className="absolute bottom-[3vw] text-[1.1vw] font-semibold uppercase tracking-[0.25em] text-white/60">
        Iglesia CEA · {siteConfig.instagramHandle}
      </p>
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
