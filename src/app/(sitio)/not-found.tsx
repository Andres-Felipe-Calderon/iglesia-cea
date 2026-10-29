import { Home, Mail } from "lucide-react";
import { Container } from "@/components/ui/container";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <Container className="flex min-h-[60vh] items-center justify-center py-20 text-center">
      <div className="max-w-xl">
        <p className="font-display text-[clamp(4rem,10vw,7rem)] font-semibold leading-none text-primary">
          404
        </p>
        <h1 className="mt-4 text-[length:var(--font-size-2xl)] font-semibold">
          No encontramos esta página
        </h1>
        <p className="mx-auto mt-4 max-w-md text-[length:var(--font-size-lg)] text-muted-foreground">
          Puede que el enlace haya cambiado o ya no exista. Pero aquí sigues
          siendo bienvenido.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Button href="/" tamano="lg">
            <Home className="size-4" aria-hidden="true" />
            Ir al inicio
          </Button>
          <Button href="/contacto" variante="outline" tamano="lg">
            <Mail className="size-4" aria-hidden="true" />
            Contactar
          </Button>
        </div>
      </div>
    </Container>
  );
}
