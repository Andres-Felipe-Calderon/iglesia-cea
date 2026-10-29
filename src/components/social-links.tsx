import type { RedSocial } from "@/lib/types";

/**
 * Iconos de marca de redes sociales como SVG inline.
 * (lucide-react ya no incluye logotipos de marca.)
 */
const iconos: Record<
  RedSocial["plataforma"],
  { label: string; path: React.ReactNode }
> = {
  instagram: {
    label: "Instagram",
    path: (
      <>
        <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
        <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
        <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
      </>
    ),
  },
  facebook: {
    label: "Facebook",
    path: (
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    ),
  },
  youtube: {
    label: "YouTube",
    path: (
      <>
        <path d="M22.54 6.42a2.78 2.78 0 0 0-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 0 0-1.94 2A29 29 0 0 0 1 11.75a29 29 0 0 0 .46 5.33A2.78 2.78 0 0 0 3.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 0 0 1.94-2 29 29 0 0 0 .46-5.25 29 29 0 0 0-.46-5.33z" />
        <polygon points="9.75 15.02 15.5 11.75 9.75 8.48 9.75 15.02" />
      </>
    ),
  },
  whatsapp: {
    label: "WhatsApp",
    path: (
      <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5z" />
    ),
  },
  tiktok: {
    label: "TikTok",
    path: (
      <path d="M9 12a4 4 0 1 0 4 4V4a5 5 0 0 0 5 5" />
    ),
  },
};

/** Lista de enlaces a redes sociales con iconos accesibles. */
export function SocialLinks({
  redes,
  className,
  claro = false,
}: {
  redes: RedSocial[];
  className?: string;
  /** true sobre fondos oscuros de marca. */
  claro?: boolean;
}) {
  if (redes.length === 0) return null;
  return (
    <ul className={className}>
      {redes.map((red) => {
        const icono = iconos[red.plataforma];
        if (!icono) return null;
        return (
          <li key={red.plataforma + red.url}>
            <a
              href={red.url}
              target="_blank"
              rel="noopener noreferrer"
              className={
                claro
                  ? "inline-flex size-11 items-center justify-center rounded-[var(--radius-full)] border border-white/20 text-white transition-[color,border-color,transform] duration-[var(--duration-base)] hover:-translate-y-0.5 hover:border-fuego-1 hover:text-fuego-1"
                  : "inline-flex size-11 items-center justify-center rounded-[var(--radius-full)] border border-border text-foreground transition-[color,border-color,transform] duration-[var(--duration-base)] hover:-translate-y-0.5 hover:border-primary hover:text-primary"
              }
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="size-5"
                aria-hidden="true"
              >
                {icono.path}
              </svg>
              <span className="sr-only">{icono.label}</span>
            </a>
          </li>
        );
      })}
    </ul>
  );
}
