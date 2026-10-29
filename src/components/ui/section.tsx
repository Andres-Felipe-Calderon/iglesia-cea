import { cn } from "@/lib/utils";
import { Container } from "./container";

/**
 * Sección con ritmo vertical consistente. `tono` controla el fondo
 * para alternar superficies y dar variedad entre secciones.
 */
export function Section({
  id,
  tono = "base",
  className,
  containerClassName,
  children,
}: {
  id?: string;
  tono?: "base" | "muted" | "surface";
  className?: string;
  containerClassName?: string;
  children: React.ReactNode;
}) {
  const fondo =
    tono === "muted"
      ? "bg-surface-muted"
      : tono === "surface"
        ? "bg-surface"
        : "bg-background";

  return (
    <section
      id={id}
      className={cn("py-16 sm:py-20 lg:py-28", fondo, className)}
    >
      <Container className={containerClassName}>{children}</Container>
    </section>
  );
}
