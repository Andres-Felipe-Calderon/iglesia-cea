import Link from "next/link";
import { cn } from "@/lib/utils";

type Variante =
  | "primary"
  | "fuego"
  | "secondary"
  | "outline"
  | "ghost"
  | "claro"
  | "contorno-claro";
type Tamano = "sm" | "md" | "lg";

const base =
  "brillo inline-flex items-center justify-center gap-2 rounded-[var(--radius-full)] font-semibold transition-[background-color,color,box-shadow,transform,border-color] duration-[var(--duration-base)] ease-[var(--ease-out)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ring)] disabled:pointer-events-none disabled:opacity-50 active:scale-[0.97]";

const variantes: Record<Variante, string> = {
  primary:
    "bg-primary text-primary-foreground shadow-sm hover:bg-primary-hover hover:shadow-md",
  // CTA principal de marca: degradado de llama con texto azul noche (AA).
  fuego: "boton-fuego",
  secondary: "bg-secondary text-secondary-foreground hover:opacity-90",
  outline:
    "border border-border-strong text-foreground hover:border-primary hover:text-primary",
  ghost: "text-foreground hover:bg-surface-muted",
  // Para fondos oscuros de marca.
  claro: "bg-white text-cea-noche hover:bg-white/90 hover:shadow-md",
  "contorno-claro":
    "border border-white/35 text-white backdrop-blur-sm hover:border-white hover:bg-white/10",
};

const tamanos: Record<Tamano, string> = {
  // Objetivos táctiles de al menos 44px de alto.
  sm: "min-h-11 px-5 text-[length:var(--font-size-sm)]",
  md: "min-h-12 px-6 text-[length:var(--font-size-base)]",
  lg: "min-h-14 px-8 text-[length:var(--font-size-base)]",
};

interface PropsBase {
  variante?: Variante;
  tamano?: Tamano;
  className?: string;
  children: React.ReactNode;
}

type PropsBoton = PropsBase &
  React.ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type PropsEnlace = PropsBase & {
  href: string;
  external?: boolean;
};

export function Button(props: PropsBoton | PropsEnlace) {
  const { variante = "primary", tamano = "md", className, children } = props;
  const clases = cn(base, variantes[variante], tamanos[tamano], className);

  if ("href" in props && props.href) {
    const { href, external } = props;
    if (external) {
      return (
        <a
          href={href}
          className={clases}
          target="_blank"
          rel="noopener noreferrer"
        >
          {children}
        </a>
      );
    }
    return (
      <Link href={href} className={clases}>
        {children}
      </Link>
    );
  }

  const {
    variante: _v,
    tamano: _t,
    className: _c,
    children: _ch,
    ...rest
  } = props as PropsBoton;
  void _v;
  void _t;
  void _c;
  void _ch;
  return (
    <button className={clases} {...rest}>
      {children}
    </button>
  );
}
