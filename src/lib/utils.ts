import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

/** Combina clases de Tailwind resolviendo conflictos. */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Zona horaria de la iglesia (Colombia). */
const ZONA = "America/Bogota";

/** Formatea una fecha ISO a texto legible en español. */
export function formatearFecha(
  iso: string,
  opciones: Intl.DateTimeFormatOptions = {
    day: "numeric",
    month: "long",
    year: "numeric",
  },
): string {
  try {
    return new Intl.DateTimeFormat("es-CO", {
      timeZone: ZONA,
      ...opciones,
    }).format(new Date(iso));
  } catch {
    return iso;
  }
}

/** Formatea una hora ISO a «6:30 p. m.» en hora de Colombia. */
export function formatearHora(iso: string): string {
  try {
    return new Intl.DateTimeFormat("es-CO", {
      hour: "numeric",
      minute: "2-digit",
      hour12: true,
      timeZone: ZONA,
    }).format(new Date(iso));
  } catch {
    return "";
  }
}
