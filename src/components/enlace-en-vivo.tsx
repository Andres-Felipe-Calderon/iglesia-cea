"use client";

import Link from "next/link";
import { PlayCircle } from "lucide-react";
import { useEstadoEnVivo } from "@/components/use-estado-en-vivo";
import { cn } from "@/lib/utils";

/** Botón «Ver en vivo» del inicio; se pone rojo cuando hay transmisión. */
export function EnlaceEnVivo({ enVivoInicial }: { enVivoInicial: boolean }) {
  const { enVivo } = useEstadoEnVivo({ enVivo: enVivoInicial });
  return (
    <Link
      href="/en-vivo"
      className="group ml-1 inline-flex min-h-12 items-center gap-2 px-2 font-semibold text-white/85 transition-colors hover:text-white"
    >
      <span className="relative grid size-9 place-items-center">
        <span
          aria-hidden="true"
          className={cn(
            "absolute inset-0 animate-ping rounded-full",
            enVivo ? "bg-red-500/50" : "bg-fuego-2/40",
          )}
        />
        <PlayCircle
          className={cn("relative size-6", enVivo ? "text-red-400" : "text-fuego-1")}
          aria-hidden="true"
        />
      </span>
      {enVivo ? "Estamos en vivo" : "Ver en vivo"}
    </Link>
  );
}
