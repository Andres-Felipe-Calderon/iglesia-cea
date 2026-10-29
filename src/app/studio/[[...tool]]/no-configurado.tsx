import Link from "next/link";
import { ArrowLeft } from "lucide-react";

/**
 * Pantalla mostrada en /studio cuando aún no hay un proyecto de Sanity
 * configurado. Explica al equipo cómo activarlo.
 */
export function StudioNoConfigurado() {
  return (
    <main className="min-h-screen bg-background text-foreground flex items-center justify-center px-6 py-16">
      <div className="prose-measure">
        <p className="text-sm font-medium uppercase tracking-wider text-primary">
          Panel de contenido
        </p>
        <h1 className="mt-3 text-[var(--font-size-2xl)] font-semibold">
          El Studio aún no está conectado
        </h1>
        <p className="mt-4 text-muted-foreground">
          El sitio funciona con datos de ejemplo. Para que el equipo de la
          iglesia pueda publicar y editar contenido desde aquí, primero hay que
          crear un proyecto de Sanity y definir las variables de entorno.
        </p>
        <ol className="mt-6 space-y-3 text-muted-foreground">
          <li>
            1. Crea un proyecto gratuito en{" "}
            <a
              className="text-primary underline underline-offset-4"
              href="https://www.sanity.io/get-started"
              target="_blank"
              rel="noopener noreferrer"
            >
              sanity.io
            </a>
            .
          </li>
          <li>
            2. Copia <code className="rounded bg-surface-muted px-1.5 py-0.5">.env.example</code>{" "}
            a <code className="rounded bg-surface-muted px-1.5 py-0.5">.env.local</code>{" "}
            y rellena el <code>projectId</code> y el dataset.
          </li>
          <li>
            3. Reinicia el servidor. El Studio aparecerá automáticamente en esta
            misma dirección.
          </li>
        </ol>
        <p className="mt-6 text-sm text-muted-foreground">
          Encontrarás los pasos detallados en el{" "}
          <code className="rounded bg-surface-muted px-1.5 py-0.5">
            README.md
          </code>{" "}
          del proyecto.
        </p>
        <div className="mt-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-medium text-primary underline-offset-4 hover:underline"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            Volver al inicio
          </Link>
        </div>
      </div>
    </main>
  );
}
