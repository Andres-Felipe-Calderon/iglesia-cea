import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";

/**
 * Logo oficial de CEA (libro abierto con llamas). El archivo original
 * tiene fondo blanco, así que se presenta dentro de una ficha blanca
 * redondeada: se lee igual sobre fondos claros y oscuros.
 * TODO: pedir a la iglesia el logo en vector (SVG) o PNG de alta resolución.
 */
export function Logo({
  claro = false,
  tamano = "md",
  className,
}: {
  /** true cuando va sobre un fondo oscuro (texto en blanco). */
  claro?: boolean;
  tamano?: "md" | "lg";
  className?: string;
}) {
  const ficha =
    tamano === "lg" ? "size-20 rounded-[var(--radius-lg)] p-1.5" : "size-11";

  return (
    <Link
      href="/"
      className={cn(
        "group flex items-center",
        tamano === "lg" ? "gap-4" : "gap-3",
        className,
      )}
      aria-label="Iglesia CEA, ir al inicio"
    >
      <span
        className={cn(
          "relative grid shrink-0 place-items-center overflow-hidden rounded-[var(--radius-md)] bg-white p-1 shadow-sm ring-1 ring-black/5 transition-transform duration-500 ease-[var(--ease-out)] group-hover:-rotate-3 group-hover:scale-105",
          ficha,
        )}
      >
        <Image
          src="/logo-cea.png"
          alt=""
          width={150}
          height={150}
          priority
          className="h-full w-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "whitespace-nowrap font-display font-extrabold tracking-tight transition-colors",
            tamano === "lg" ? "text-[2rem] leading-none" : "text-[1.125rem]",
            claro ? "text-white" : "text-foreground",
          )}
        >
          Iglesia CEA
        </span>
        <span
          className={cn(
            "whitespace-nowrap font-medium uppercase transition-colors",
            tamano === "lg"
              ? "mt-2 text-[0.7rem] tracking-[0.16em]"
              : "mt-1 hidden text-[0.6rem] tracking-[0.14em] sm:block",
            claro ? "text-white/70" : "text-muted-foreground",
          )}
        >
          Centro Evangelístico en Avivamiento
        </span>
      </span>
    </Link>
  );
}
