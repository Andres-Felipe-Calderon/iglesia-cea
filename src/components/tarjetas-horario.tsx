import Image from "next/image";
import { Church, HandHeart, Users, type LucideIcon } from "lucide-react";
import type { HorarioCulto } from "@/lib/types";
import { Reveal } from "@/components/ui/reveal";
import { InsigniaProximo } from "@/components/insignia-proximo";

const foto = (id: string) =>
  `https://images.unsplash.com/${id}?auto=format&fit=crop&w=900&h=1100&q=75`;

/**
 * Foto e ícono según el tipo de culto (por palabras del nombre). Así cada
 * tarjeta tiene su propia atmósfera sin pedirle una imagen a la iglesia.
 */
export function estiloDe(nombre: string): { imagen: string; icono: LucideIcon } {
  const n = nombre.toLowerCase();
  if (n.includes("oraci"))
    return { imagen: foto("photo-1478147427282-58a87a120781"), icono: HandHeart };
  if (n.includes("juven") || n.includes("joven"))
    return { imagen: foto("photo-1529333166437-7750a6dd5a70"), icono: Users };
  return { imagen: foto("photo-1524368535928-5b5e00ddc76b"), icono: Church };
}

/** Separa «7:00 p. m.» en número («7:00») y sufijo («p. m.»). */
export function partirHora(hora: string): [string, string] {
  const m = hora.match(/^(\d{1,2}:\d{2})\s*(.*)$/);
  return m ? [m[1], m[2]] : [hora, ""];
}

/**
 * Tarjetas verticales de los cultos semanales: foto a sangre teñida de azul
 * noche, día enorme, hora protagonista y la marca «Próximo» en el que viene.
 */
export function TarjetasHorario({ horarios }: { horarios: HorarioCulto[] }) {
  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {horarios.map((h, i) => {
        const { imagen, icono: Icono } = estiloDe(h.nombre);
        const [numero, sufijo] = partirHora(h.hora);
        return (
          <li key={h.dia + h.hora} className={i === 2 ? "sm:col-span-2 lg:col-span-1" : undefined}>
            <Reveal delay={i * 120} className="h-full">
              <article className="group @container relative isolate flex h-full min-h-[24rem] flex-col justify-between overflow-hidden rounded-[var(--radius-xl)] border border-white/10 p-6 text-white shadow-lg transition-[transform,box-shadow,border-color] duration-700 ease-[var(--ease-out)] hover:-translate-y-2 hover:border-fuego-2/70 hover:shadow-[var(--shadow-fuego)] sm:p-7 lg:min-h-[28rem]">
                <Image
                  src={imagen}
                  alt=""
                  fill
                  sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                  className="-z-20 object-cover transition-transform duration-[1400ms] ease-[var(--ease-out)] group-hover:scale-110"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -z-10 bg-gradient-to-b from-cea-noche/85 via-cea-noche/55 to-cea-noche"
                />
                <div
                  aria-hidden="true"
                  className="absolute -bottom-24 -right-24 -z-10 size-64 rounded-full bg-fuego-2/0 blur-3xl transition-colors duration-700 group-hover:bg-fuego-2/45"
                />

                {/* Arriba: ícono + insignia «Próximo» y el día enorme */}
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="grid size-12 place-items-center rounded-full bg-[image:var(--fuego-gradiente)] text-cea-noche shadow-[var(--shadow-fuego)] transition-transform duration-700 group-hover:rotate-[-8deg] group-hover:scale-110">
                      <Icono className="size-6" aria-hidden="true" />
                    </span>
                    <InsigniaProximo horarios={horarios} indice={i} />
                  </div>
                  <h3 className="mt-6 font-display text-[clamp(2.2rem,16cqi,3.5rem)] font-extrabold uppercase leading-[0.9] tracking-[-0.04em]">
                    {h.dia}
                  </h3>
                </div>

                {/* Abajo: hora protagonista y nombre del culto */}
                <div>
                  <span
                    aria-hidden="true"
                    className="mb-5 block h-1 w-12 rounded-full bg-[image:var(--fuego-gradiente)] transition-all duration-700 group-hover:w-24"
                  />
                  <p className="flex items-baseline gap-2 whitespace-nowrap font-display leading-none">
                    <span className="texto-fuego text-[clamp(3rem,26cqi,5rem)] font-extrabold tracking-[-0.04em]">
                      {numero}
                    </span>
                    {sufijo && (
                      <span className="text-[clamp(1rem,8cqi,1.5rem)] font-bold text-white/75">
                        {sufijo}
                      </span>
                    )}
                  </p>
                  <p className="mt-3 text-[clamp(1rem,6.5cqi,1.2rem)] font-semibold text-white/90">
                    {h.nombre}
                  </p>
                </div>
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
