import { cn } from "@/lib/utils";

/**
 * Encabezado de sección. Admite alineación a la izquierda (por defecto,
 * más editorial) o centrada, y variante `claro` para fondos oscuros.
 */
export function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  claro = false,
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  description?: string;
  align?: "left" | "center";
  claro?: boolean;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "max-w-2xl",
        align === "center" && "mx-auto text-center",
        className,
      )}
    >
      {eyebrow && (
        <p
          className={cn(
            "inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.18em]",
            claro ? "text-fuego-1" : "text-primary",
          )}
        >
          <span
            aria-hidden="true"
            className={cn("h-px w-8", claro ? "bg-fuego-1" : "bg-primary")}
          />
          {eyebrow}
        </p>
      )}
      <h2
        className={cn(
          "mt-4 text-[length:var(--font-size-2xl)] font-extrabold leading-[1]",
          claro && "text-white",
        )}
      >
        {title}
      </h2>
      {description && (
        <p
          className={cn(
            "mt-5 text-[length:var(--font-size-lg)] leading-relaxed",
            claro ? "text-white/70" : "text-muted-foreground",
            align === "center" && "mx-auto",
          )}
        >
          {description}
        </p>
      )}
    </div>
  );
}
