import type { HorarioCulto } from "./types";

/** Colombia no tiene horario de verano: UTC−5 todo el año. */
const OFFSET_BOGOTA_MS = -5 * 60 * 60 * 1000;

const DIAS: Record<string, number> = {
  domingo: 0,
  lunes: 1,
  martes: 2,
  miercoles: 3,
  jueves: 4,
  viernes: 5,
  sabado: 6,
};

const sinTildes = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

/** «7:00 p. m.» → { h: 19, m: 0 }. Devuelve null si no se entiende. */
function parsearHora(hora: string): { h: number; m: number } | null {
  const m = sinTildes(hora).match(/(\d{1,2})(?::(\d{2}))?\s*([ap])?\.?\s*m?/);
  if (!m) return null;
  let h = Number(m[1]);
  const min = Number(m[2] ?? 0);
  if (m[3] === "p" && h < 12) h += 12;
  if (m[3] === "a" && h === 12) h = 0;
  return h < 24 && min < 60 ? { h, m: min } : null;
}

/**
 * Próximo culto según los horarios semanales, calculado en hora de Bogotá.
 * Solo debe llamarse en el cliente (usa la hora actual).
 */
export function proximoCulto(
  horarios: HorarioCulto[],
  ahora: number,
): { horario: HorarioCulto; inicio: Date } | null {
  let mejor: { horario: HorarioCulto; inicio: Date } | null = null;
  // «Ahora» expresado como reloj de pared de Bogotá.
  const local = new Date(ahora + OFFSET_BOGOTA_MS);

  for (const horario of horarios) {
    const dia = DIAS[sinTildes(horario.dia)];
    const hora = parsearHora(horario.hora);
    if (dia === undefined || !hora) continue;

    for (let suma = 0; suma <= 7; suma++) {
      const candidato = new Date(
        Date.UTC(
          local.getUTCFullYear(),
          local.getUTCMonth(),
          local.getUTCDate() + suma,
          hora.h,
          hora.m,
        ) - OFFSET_BOGOTA_MS,
      );
      if (
        new Date(candidato.getTime() + OFFSET_BOGOTA_MS).getUTCDay() === dia &&
        candidato.getTime() > ahora
      ) {
        if (!mejor || candidato < mejor.inicio) mejor = { horario, inicio: candidato };
        break;
      }
    }
  }
  return mejor;
}
