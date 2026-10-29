import Image from "next/image";
import { Container } from "@/components/ui/container";
import { Brasas } from "@/components/fx/brasas";

/**
 * Cabecera de página interior: superficie azul noche de marca con foto
 * opcional de fondo, orbes de fuego, brasas y una palabra gigante en
 * contorno. El header global se superpone transparente encima.
 */
export function PageHeader({
  eyebrow,
  title,
  description,
  imagen,
  palabraGigante,
  children,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  /** URL de una foto que se funde con el azul de marca. */
  imagen?: string;
  /** Palabra decorativa enorme en contorno al pie de la cabecera. */
  palabraGigante?: string;
  /** Contenido extra bajo la descripción (chips, datos, acciones). */
  children?: React.ReactNode;
}) {
  return (
    <section className="superficie-noche grano relative isolate overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 -z-10">
        {imagen && (
          <>
            <Image
              src={imagen}
              alt=""
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-35"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-cea-noche via-cea-noche/80 to-cea-noche/30" />
            <div className="absolute inset-0 bg-gradient-to-t from-cea-noche via-transparent to-cea-noche/60" />
          </>
        )}
        <div className="orbe orbe-fuego -bottom-40 right-[-10%] size-[34rem]" />
        <div
          className="orbe orbe-azul -top-40 left-[-10%] size-[30rem]"
          style={{ animationDelay: "-4s" }}
        />
        <Brasas densidad={22} />
      </div>

      <Container className="relative pb-20 pt-[calc(var(--header-h)+4.5rem)] sm:pb-24 lg:pb-32 lg:pt-[calc(var(--header-h)+7rem)]">
        <div className="max-w-3xl">
          {eyebrow && (
            <p className="aparecer inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em] text-fuego-1">
              <span aria-hidden="true" className="h-px w-8 bg-fuego-1" />
              {eyebrow}
            </p>
          )}
          <h1
            className="aparecer mt-5 text-[clamp(2.8rem,1.6rem+5vw,6rem)] font-extrabold leading-[0.95] tracking-[-0.04em] text-white"
            style={{ animationDelay: "120ms" }}
          >
            {title}
          </h1>
          {description && (
            <p
              className="aparecer mt-7 max-w-2xl text-[length:var(--font-size-lg)] leading-relaxed text-white/75"
              style={{ animationDelay: "240ms" }}
            >
              {description}
            </p>
          )}
          {children && (
            <div className="aparecer mt-10" style={{ animationDelay: "360ms" }}>
              {children}
            </div>
          )}
        </div>
      </Container>

      {palabraGigante && (
        <p
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-[0.18em] right-0 select-none whitespace-nowrap font-display text-[clamp(5rem,17vw,16rem)] font-extrabold uppercase leading-none tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.12)]"
        >
          {palabraGigante}
        </p>
      )}
    </section>
  );
}
