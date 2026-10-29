"use client";

import { useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

/** Alterna entre modo claro y oscuro, persistiendo la elección. */
export function ThemeToggle({ claro = false }: { claro?: boolean }) {
  const [oscuro, setOscuro] = useState<boolean | null>(null);

  useEffect(() => {
    // Sincroniza el estado del botón con la clase aplicada por el script
    // anti-flash (lectura del DOM solo disponible tras el montaje).
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setOscuro(document.documentElement.classList.contains("dark"));
  }, []);

  function alternar() {
    const nuevo = !document.documentElement.classList.contains("dark");
    document.documentElement.classList.toggle("dark", nuevo);
    try {
      localStorage.setItem("tema", nuevo ? "oscuro" : "claro");
    } catch {
      // Ignorar si localStorage no está disponible.
    }
    setOscuro(nuevo);
  }

  return (
    <button
      type="button"
      onClick={alternar}
      className={cn(
        "inline-flex size-11 items-center justify-center rounded-[var(--radius-full)] border transition-colors duration-[var(--duration-base)]",
        claro
          ? "border-white/30 text-white hover:border-white"
          : "border-border text-foreground hover:border-primary hover:text-primary",
      )}
      aria-label={oscuro ? "Activar modo claro" : "Activar modo oscuro"}
    >
      {oscuro ? (
        <Sun className="size-5" aria-hidden="true" />
      ) : (
        <Moon className="size-5" aria-hidden="true" />
      )}
    </button>
  );
}
