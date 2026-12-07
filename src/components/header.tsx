"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import { navLinks } from "@/lib/nav";
import { cn } from "@/lib/utils";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";
import { Logo } from "@/components/logo";
import { useEstadoEnVivo } from "@/components/use-estado-en-vivo";

/**
 * Rutas que empiezan con una cabecera oscura de marca: ahí el header se
 * superpone transparente (texto blanco) hasta que el usuario hace scroll.
 */
const RUTAS_SOBRE_OSCURO = new Set([
  "/",
  "/eventos",
  "/anuncios",
  "/galeria",
  "/nosotros",
  "/contacto",
  "/en-vivo",
]);

export function Header({ enVivo: enVivoInicial = false }: { enVivo?: boolean }) {
  const { enVivo } = useEstadoEnVivo({ enVivo: enVivoInicial });
  const pathname = usePathname();
  const [abierto, setAbierto] = useState(false);
  const [conScroll, setConScroll] = useState(false);
  const [oculto, setOculto] = useState(false);

  const superpuesto = RUTAS_SOBRE_OSCURO.has(pathname);
  const transparente = superpuesto && !conScroll && !abierto;

  // Fondo sólido al hacer scroll; se oculta al bajar y reaparece al subir.
  useEffect(() => {
    let ultimoY = window.scrollY;
    let raf = 0;
    const actualizar = () => {
      const y = window.scrollY;
      setConScroll(y > 24);
      setOculto(y > 320 && y > ultimoY + 4);
      if (y < ultimoY - 4 || y <= 320) setOculto(false);
      ultimoY = y;
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(actualizar);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
    };
  }, []);

  // Cierra con Escape y bloquea el scroll cuando el menú móvil está abierto.
  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if (e.key === "Escape") setAbierto(false);
    }
    if (abierto) {
      document.addEventListener("keydown", onKey);
      document.body.style.overflow = "hidden";
    }
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [abierto]);

  function esActivo(href: string) {
    if (href === "/") return pathname === "/";
    return pathname.startsWith(href);
  }

  return (
    <header
      className={cn(
        "inset-x-0 top-0 z-[var(--z-header)] transition-[background-color,box-shadow,transform,border-color] duration-500 ease-[var(--ease-out)]",
        superpuesto ? "fixed" : "sticky",
        transparente
          ? "border-b border-transparent bg-transparent"
          : "border-b border-border bg-background/80 shadow-sm backdrop-blur-xl",
        oculto && !abierto && "-translate-y-full",
      )}
    >
      <div className="mx-auto flex h-[var(--header-h)] w-full max-w-[80rem] items-center justify-between gap-4 px-5 sm:px-8 lg:px-10">
        <Logo claro={transparente} />

        {/* Navegación de escritorio */}
        <nav aria-label="Principal" className="hidden lg:block">
          <ul
            className={cn(
              "flex items-center gap-1 rounded-[var(--radius-full)] p-1 transition-colors duration-500",
              transparente
                ? "bg-white/8 ring-1 ring-white/15 backdrop-blur-md"
                : "bg-surface-muted/70",
            )}
          >
            {navLinks.map((link) => {
              const activo = esActivo(link.href);
              return (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    aria-current={activo ? "page" : undefined}
                    className={cn(
                      "relative inline-flex min-h-10 items-center rounded-[var(--radius-full)] px-4 text-[length:var(--font-size-sm)] font-medium transition-colors duration-[var(--duration-base)]",
                      transparente
                        ? activo
                          ? "bg-white text-cea-noche"
                          : "text-white/80 hover:text-white"
                        : activo
                          ? "bg-primary text-primary-foreground"
                          : "text-muted-foreground hover:text-foreground",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          {enVivo && (
            <Link
              href="/en-vivo"
              className="inline-flex min-h-11 min-w-11 items-center justify-center gap-2 rounded-[var(--radius-full)] bg-red-600 px-3 text-xs sm:px-4 font-bold uppercase tracking-[0.16em] text-white shadow-[0_0_24px_rgba(239,68,68,0.55)] transition-transform hover:scale-105"
            >
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-white opacity-75" />
                <span className="relative inline-flex size-2 rounded-full bg-white" />
              </span>
              <span className="max-sm:sr-only">En vivo</span>
            </Link>
          )}
          <ThemeToggle claro={transparente} />
          <div className="hidden sm:block">
            <Button href="/contacto" variante="fuego" tamano="sm">
              Visítanos
            </Button>
          </div>
          {/* Botón de menú móvil */}
          <button
            type="button"
            className={cn(
              "inline-flex size-11 items-center justify-center rounded-[var(--radius-full)] border transition-colors lg:hidden",
              transparente
                ? "border-white/30 text-white"
                : "border-border text-foreground",
            )}
            aria-expanded={abierto}
            aria-controls="menu-movil"
            aria-label={abierto ? "Cerrar menú" : "Abrir menú"}
            onClick={() => setAbierto((v) => !v)}
          >
            {abierto ? (
              <X className="size-5" aria-hidden="true" />
            ) : (
              <Menu className="size-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Menú móvil */}
      {abierto && (
        <div
          id="menu-movil"
          className="h-[calc(100svh-var(--header-h))] overflow-y-auto border-t border-border bg-background lg:hidden"
        >
          <nav
            aria-label="Móvil"
            className="mx-auto w-full max-w-[80rem] px-5 py-6 sm:px-8"
          >
            <ul className="flex flex-col gap-1">
              {navLinks.map((link, i) => (
                <li
                  key={link.href}
                  className="aparecer"
                  style={{ animationDelay: `${i * 50}ms` }}
                >
                  <Link
                    href={link.href}
                    onClick={() => setAbierto(false)}
                    aria-current={esActivo(link.href) ? "page" : undefined}
                    className={cn(
                      "flex min-h-14 items-center rounded-[var(--radius-md)] px-4 font-display text-2xl font-bold transition-colors",
                      esActivo(link.href)
                        ? "bg-accent-soft text-primary"
                        : "text-foreground hover:bg-surface-muted",
                    )}
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
              <li
                className="aparecer"
                style={{ animationDelay: `${navLinks.length * 50}ms` }}
              >
                <Link
                  href="/en-vivo"
                  onClick={() => setAbierto(false)}
                  aria-current={esActivo("/en-vivo") ? "page" : undefined}
                  className={cn(
                    "flex min-h-14 items-center gap-3 rounded-[var(--radius-md)] px-4 font-display text-2xl font-bold transition-colors",
                    esActivo("/en-vivo")
                      ? "bg-accent-soft text-primary"
                      : "text-foreground hover:bg-surface-muted",
                  )}
                >
                  En vivo
                  {enVivo && (
                    <span className="rounded-full bg-red-600 px-2 py-0.5 text-xs font-bold uppercase tracking-wider text-white">
                      Ahora
                    </span>
                  )}
                </Link>
              </li>
              <li className="mt-4">
                <Button
                  href="/contacto"
                  variante="fuego"
                  tamano="lg"
                  className="w-full"
                >
                  Visítanos
                </Button>
              </li>
            </ul>
          </nav>
        </div>
      )}
    </header>
  );
}
