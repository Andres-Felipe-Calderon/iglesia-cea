import { Flame } from "lucide-react";
import { Fragment } from "react";

/**
 * Franja infinita de palabras. Se duplica el contenido para que el bucle
 * sea continuo; la copia queda oculta para lectores de pantalla.
 */
export function Marquee({ items }: { items: string[] }) {
  const fila = (oculta: boolean) => (
    <ul className="flex shrink-0 items-center" aria-hidden={oculta || undefined}>
      {items.map((item, i) => (
        <Fragment key={item + i}>
          <li className="px-6 font-display text-[clamp(1.75rem,1.2rem+2.6vw,3.5rem)] font-extrabold uppercase tracking-tight whitespace-nowrap sm:px-10">
            {i % 2 === 0 ? (
              item
            ) : (
              <span className="text-transparent [-webkit-text-stroke:1.5px_currentColor]">
                {item}
              </span>
            )}
          </li>
          <li aria-hidden="true">
            <Flame className="size-7 text-fuego-2 sm:size-9" />
          </li>
        </Fragment>
      ))}
    </ul>
  );

  return (
    <div className="marquee-pausa relative overflow-hidden [mask-image:linear-gradient(90deg,transparent,#000_8%,#000_92%,transparent)]">
      <div className="marquee">
        {fila(false)}
        {fila(true)}
      </div>
    </div>
  );
}
