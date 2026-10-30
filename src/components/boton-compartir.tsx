"use client";

import { useState } from "react";
import { Check, Share2 } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Comparte la página actual con el menú nativo del celular; en escritorio
 * (sin Web Share API) copia el enlace al portapapeles.
 */
export function BotonCompartir({
  titulo,
  texto,
  className,
  children,
}: {
  titulo: string;
  texto: string;
  className?: string;
  children?: React.ReactNode;
}) {
  const [copiado, setCopiado] = useState(false);

  async function compartir() {
    const url = window.location.href;
    try {
      if (navigator.share) {
        await navigator.share({ title: titulo, text: texto, url });
        return;
      }
      await navigator.clipboard.writeText(url);
      setCopiado(true);
      window.setTimeout(() => setCopiado(false), 2500);
    } catch {
      // El usuario canceló o el navegador no lo permite: no hacemos nada.
    }
  }

  return (
    <button type="button" onClick={compartir} className={cn(className)}>
      {children}
      <span className="sr-only" aria-live="polite">
        {copiado ? "Enlace copiado" : ""}
      </span>
      {copiado && (
        <span className="absolute right-4 top-4 inline-flex items-center gap-1 rounded-full bg-success px-2 py-0.5 text-xs font-semibold text-white">
          <Check className="size-3" aria-hidden="true" />
          Copiado
        </span>
      )}
      {!children && <Share2 className="size-5" aria-hidden="true" />}
    </button>
  );
}
