import Link from "next/link";
import { MapPin, Clock, Mail, Phone } from "lucide-react";
import { navLinks } from "@/lib/nav";
import { siteConfig } from "@/lib/site-config";
import { SocialLinks } from "@/components/social-links";
import type { ConfiguracionSitio } from "@/lib/types";
import { Logo } from "@/components/logo";

export function Footer({ config }: { config: ConfiguracionSitio }) {
  const anio = "2026"; // Año fijo para compatibilidad con prerender.

  return (
    <footer className="superficie-noche grano relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="orbe orbe-fuego -z-10 -bottom-48 left-1/2 size-[36rem] -translate-x-1/2 opacity-40"
      />
      <div className="mx-auto w-full max-w-[80rem] px-5 pt-20 pb-10 sm:px-8 lg:px-10">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-12 lg:gap-10">
          {/* Marca */}
          <div className="md:col-span-2 lg:col-span-4">
            <Logo claro tamano="lg" />
            <p className="mt-6 max-w-sm font-display text-xl font-bold leading-snug text-white">
              {config.lema}
            </p>
            <p className="mt-2 max-w-sm text-[length:var(--font-size-sm)] text-white/60">
              Una familia que adora, ora y lleva el evangelio a su ciudad.
            </p>
            <SocialLinks
              redes={config.redes}
              claro
              className="mt-6 flex gap-3"
            />
          </div>

          {/* Navegación */}
          <nav aria-label="Pie de página" className="lg:col-span-2">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
              Explora
            </h2>
            <ul className="mt-4 space-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-[length:var(--font-size-sm)] text-white/65 transition-colors hover:text-fuego-1"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Horarios */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
              Horarios
            </h2>
            <ul className="mt-4 space-y-3">
              {config.horarios.map((h) => (
                <li
                  key={h.dia + h.hora}
                  className="flex items-start gap-2 text-[length:var(--font-size-sm)] text-white/65"
                >
                  <Clock
                    className="mt-0.5 size-4 shrink-0 text-fuego-1"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="text-white">{h.nombre}</span>
                    <br />
                    {h.dia} · {h.hora}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Contacto */}
          <div className="lg:col-span-3">
            <h2 className="font-display text-sm font-bold uppercase tracking-[0.16em] text-white">
              Contacto
            </h2>
            <ul className="mt-4 space-y-3 text-[length:var(--font-size-sm)] text-white/65">
              <li className="flex items-start gap-2">
                <MapPin
                  className="mt-0.5 size-4 shrink-0 text-fuego-1"
                  aria-hidden="true"
                />
                <span>{config.direccion}</span>
              </li>
              <li className="flex items-start gap-2">
                <Phone
                  className="mt-0.5 size-4 shrink-0 text-fuego-1"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${config.telefono.replace(/\s+/g, "")}`}
                  className="transition-colors hover:text-fuego-1"
                >
                  {config.telefono}
                </a>
              </li>
              <li className="flex items-start gap-2">
                <Mail
                  className="mt-0.5 size-4 shrink-0 text-fuego-1"
                  aria-hidden="true"
                />
                <a
                  href={`mailto:${config.correo}`}
                  className="break-words transition-colors hover:text-fuego-1"
                >
                  {config.correo}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Firma gigante de marca (decorativa) */}
        <p
          aria-hidden="true"
          className="mt-20 select-none whitespace-nowrap text-center font-display text-[clamp(3.5rem,13vw,12.5rem)] font-extrabold uppercase leading-[0.8] tracking-[-0.05em] text-transparent [-webkit-text-stroke:1px_rgba(255,255,255,0.14)]"
        >
          Avivamiento
        </p>

        <div className="mt-10 flex flex-col gap-3 border-t border-white/10 pt-6 text-[length:var(--font-size-xs)] text-white/65 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {anio} {config.nombre}. Hecho con cuidado para la comunidad.
          </p>
          <p>
            Síguenos en{" "}
            <a
              href={siteConfig.instagram}
              target="_blank"
              rel="noopener noreferrer"
              className="text-fuego-1 hover:underline"
            >
              {siteConfig.instagramHandle}
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
