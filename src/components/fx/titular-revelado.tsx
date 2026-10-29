import { Fragment } from "react";

/**
 * Titular que se revela palabra por palabra solo con CSS (sin JS, se
 * renderiza en el servidor). Las palabras indicadas en `resaltar` llevan
 * el degradado de fuego. El texto completo queda accesible para lectores
 * de pantalla mediante aria-label.
 */
export function TitularRevelado({
  texto,
  resaltar = [],
  retrasoInicial = 150,
  paso = 90,
  className,
}: {
  texto: string;
  resaltar?: string[];
  retrasoInicial?: number;
  paso?: number;
  className?: string;
}) {
  const palabras = texto.split(" ");
  const claves = resaltar.map((p) => p.toLowerCase());

  return (
    <h1 className={className} aria-label={texto}>
      {palabras.map((palabra, i) => {
        const limpia = palabra.toLowerCase().replace(/[.,;:!¡?¿]/g, "");
        return (
          <Fragment key={i}>
            <span className="palabra" aria-hidden="true">
              <span
                className={claves.includes(limpia) ? "texto-fuego" : undefined}
                style={{ animationDelay: `${retrasoInicial + i * paso}ms` }}
              >
                {palabra}
              </span>
            </span>
            {i < palabras.length - 1 && " "}
          </Fragment>
        );
      })}
    </h1>
  );
}
