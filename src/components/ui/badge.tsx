import { cn } from "@/lib/utils";

/** Etiqueta pequeña para estados (p. ej. "Próximo", "Destacado"). */
export function Badge({
  children,
  tono = "primary",
  className,
}: {
  children: React.ReactNode;
  tono?: "primary" | "secondary" | "neutral";
  className?: string;
}) {
  const estilos =
    tono === "primary"
      ? "bg-accent-soft text-primary"
      : tono === "secondary"
        ? "bg-secondary/15 text-secondary"
        : "bg-surface-muted text-muted-foreground";

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-[var(--radius-full)] px-3 py-1 text-[length:var(--font-size-xs)] font-semibold uppercase tracking-wide",
        estilos,
        className,
      )}
    >
      {children}
    </span>
  );
}
