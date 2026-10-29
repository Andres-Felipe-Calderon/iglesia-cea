"use client";

import { CalendarPlus } from "lucide-react";
import { Button } from "@/components/ui/button";

interface Props {
  titulo: string;
  descripcion: string;
  lugar: string;
  inicio: string;
  fin?: string;
}

/** Convierte una fecha ISO al formato UTC de iCalendar (YYYYMMDDTHHMMSSZ). */
function aFechaICS(iso: string): string {
  return new Date(iso)
    .toISOString()
    .replace(/[-:]/g, "")
    .replace(/\.\d{3}/, "");
}

function escaparICS(texto: string): string {
  return texto
    .replace(/\\/g, "\\\\")
    .replace(/;/g, "\\;")
    .replace(/,/g, "\\,")
    .replace(/\n/g, "\\n");
}

/** Botón que descarga un archivo .ics para añadir el evento al calendario. */
export function AddToCalendar({
  titulo,
  descripcion,
  lugar,
  inicio,
  fin,
}: Props) {
  function descargar() {
    const finReal =
      fin ?? new Date(new Date(inicio).getTime() + 2 * 3600_000).toISOString();

    const lineas = [
      "BEGIN:VCALENDAR",
      "VERSION:2.0",
      "PRODID:-//Iglesia CEA//ES",
      "CALSCALE:GREGORIAN",
      "BEGIN:VEVENT",
      `UID:${aFechaICS(inicio)}-${Math.abs(
        titulo.split("").reduce((a, c) => a + c.charCodeAt(0), 0),
      )}@iglesiacea`,
      `DTSTAMP:${aFechaICS(new Date().toISOString())}`,
      `DTSTART:${aFechaICS(inicio)}`,
      `DTEND:${aFechaICS(finReal)}`,
      `SUMMARY:${escaparICS(titulo)}`,
      `DESCRIPTION:${escaparICS(descripcion)}`,
      `LOCATION:${escaparICS(lugar)}`,
      "END:VEVENT",
      "END:VCALENDAR",
    ];

    const blob = new Blob([lineas.join("\r\n")], {
      type: "text/calendar;charset=utf-8",
    });
    const url = URL.createObjectURL(blob);
    const enlace = document.createElement("a");
    enlace.href = url;
    enlace.download = `${titulo
      .toLowerCase()
      .replace(/[^a-z0-9]+/gi, "-")
      .replace(/^-+|-+$/g, "")}.ics`;
    document.body.appendChild(enlace);
    enlace.click();
    document.body.removeChild(enlace);
    URL.revokeObjectURL(url);
  }

  return (
    <Button type="button" onClick={descargar} variante="outline">
      <CalendarPlus className="size-4" aria-hidden="true" />
      Añadir al calendario
    </Button>
  );
}
