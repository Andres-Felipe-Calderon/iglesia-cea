"use client";

import { Radio } from "lucide-react";
import type { HorarioCulto } from "@/lib/types";
import { useEstadoEnVivo, type EstadoEnVivo } from "@/components/use-estado-en-vivo";
import { ProximaTransmision } from "@/components/proxima-transmision";
import { ReproductorEnVivo } from "@/components/reproductor-en-vivo";
import { embedEnVivo, idDeYoutube, miniaturaEnVivo } from "@/lib/youtube";

/*
 * Partes de /en-vivo que cambian con el interruptor «Estamos en vivo». El
 * servidor las pinta con su valor (que puede venir de caché) y el navegador
 * las corrige solo al confirmar el estado con Sanity (useEstadoEnVivo).
 */

/** Insignia, título y bajada de la cabecera de /en-vivo. */
export function EncabezadoEnVivo({ inicial }: { inicial: EstadoEnVivo }) {
  const { enVivo, enVivoTitulo } = useEstadoEnVivo(inicial);
  return (
    <div>
      <div className="aparecer flex flex-wrap items-center gap-3">
        {enVivo ? (
          <span className="inline-flex items-center gap-2 rounded-[var(--radius-full)] bg-red-600 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-white shadow-[0_0_30px_rgba(239,68,68,0.6)] sm:text-sm">
            <span className="relative flex size-2.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
              <span className="relative inline-flex size-2.5 rounded-full bg-white" />
            </span>
            En vivo ahora
          </span>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-[var(--radius-full)] border border-white/15 bg-white/5 px-4 py-2 text-xs font-bold uppercase tracking-[0.2em] text-fuego-1 backdrop-blur-md sm:text-sm">
            <Radio className="size-4" aria-hidden="true" />
            Transmisión en vivo
          </span>
        )}
      </div>

      <h1
        className="aparecer mt-6 max-w-6xl text-[clamp(2.6rem,1.4rem+4.2vw,5.25rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white"
        style={{ animationDelay: "100ms" }}
      >
        {enVivo ? (
          <>
            {enVivoTitulo || "Estamos"} <span className="texto-fuego">en vivo</span>
          </>
        ) : (
          <>
            La iglesia, <span className="texto-fuego">donde estés</span>
          </>
        )}
      </h1>
      <p
        className="aparecer mt-6 max-w-3xl text-[length:var(--font-size-lg)] leading-relaxed text-white/75"
        style={{ animationDelay: "200ms" }}
      >
        {enVivo
          ? "Bienvenido. Adora, ora y escucha la Palabra con nosotros. Si es tu primera vez, escríbenos: queremos conocerte."
          : "Si no puedes acompañarnos en el templo, conéctate a nuestras transmisiones y vive el culto desde casa, el trabajo o el hospital."}
      </p>
    </div>
  );
}

/** Reproductor cuando hay transmisión; si no, la cuenta al próximo culto. */
export function PantallaEnVivo({
  inicial,
  embedCanal,
  horarios,
  enlaceRespaldo,
}: {
  inicial: EstadoEnVivo;
  /** Embed del canal resuelto en el servidor (si no se pegó un enlace). */
  embedCanal: string | null;
  horarios: HorarioCulto[];
  /** Dónde buscar la transmisión si no hay enlace de YouTube. */
  enlaceRespaldo: string;
}) {
  const { enVivo, enVivoTitulo, videoEnVivo } = useEstadoEnVivo(inicial);
  const idVideo = idDeYoutube(videoEnVivo);
  const embed = idVideo ? embedEnVivo(idVideo) : embedCanal;

  if (enVivo && embed) {
    return (
      <div className="overflow-hidden rounded-[var(--radius-xl)] bg-black shadow-[0_0_0_1px_rgba(255,255,255,0.1),0_30px_80px_-20px_rgba(239,68,68,0.45)]">
        <ReproductorEnVivo
          src={embed}
          titulo={enVivoTitulo || "Transmisión en vivo de Iglesia CEA"}
          poster={idVideo ? miniaturaEnVivo(idVideo) : undefined}
        />
      </div>
    );
  }

  return (
    <div className="relative flex aspect-video min-h-[22rem] flex-col justify-center overflow-hidden rounded-[var(--radius-xl)] border border-white/10 bg-white/[0.04] p-6 backdrop-blur-sm sm:p-10">
      <div className="max-w-xl">
        <ProximaTransmision horarios={horarios} />
      </div>
      {enVivo && !embed && (
        // Encendieron «En vivo» pero falta el enlace de YouTube.
        <p className="mt-6 text-sm text-white/70">
          La transmisión está empezando. Si no aparece aquí, búscala en{" "}
          <a
            href={enlaceRespaldo}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-fuego-1 underline-offset-4 hover:underline"
          >
            nuestras redes
          </a>
          .
        </p>
      )}
    </div>
  );
}
